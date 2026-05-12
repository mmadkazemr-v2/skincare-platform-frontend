"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import {useRouter, useSearchParams} from "next/navigation";
import {
    mockClinicGateway,
    ClientProfile,
    ConfirmedCondition,
    ConditionSuggestion,
    PricingBreakdown,
    ProgressReport,
    TreatmentSession,
} from "@/modules/clinic";
import type {SeverityLevel} from "@/modules/clinic/domain/types";

import {Card} from "@/shared/ui/card/Card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {Button} from "@/shared/ui/button/Button";
import {Badge} from "@/shared/ui/badge";
import {Select} from "@/shared/ui/select";
import {Progress} from "@/shared/ui/progress";
import {Modal} from "@/shared/ui/feedback/modal";
import {Input} from "@/shared/ui/input/Input";
import {Textarea} from "@/shared/ui/form";

const statusLabel: Record<TreatmentSession["status"], string> = {
    scheduled: "برنامه‌ریزی‌شده",
    in_progress: "در حال انجام",
    completed: "تکمیل‌شده",
};

const statusVariant: Record<TreatmentSession["status"], "neutral" | "warning" | "success"> = {
    scheduled: "neutral",
    in_progress: "warning",
    completed: "success",
};

type ClientLifecycleStatus = "active" | "in_treatment" | "completed";

const getClientLifecycleStatus = (clientSessions: TreatmentSession[]): ClientLifecycleStatus => {
    if (clientSessions.length === 0) return "active";
    if (clientSessions.some((session) => session.status !== "completed")) return "in_treatment";
    return "completed";
};

export default function WorkspacePage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [clients, setClients] = useState<ClientProfile[]>([]);
    const [selectedClientId, setSelectedClientId] = useState<string>("");
    const [clientSearchQuery, setClientSearchQuery] = useState("");
    const [clientStatusFilter, setClientStatusFilter] = useState<"all" | ClientLifecycleStatus>("all");
    const [clientStatusMap, setClientStatusMap] = useState<Record<string, ClientLifecycleStatus>>({});

    const [suggestions, setSuggestions] = useState<ConditionSuggestion[]>([]);
    const [confirmedConditions, setConfirmedConditions] = useState<ConfirmedCondition[]>([]);
    const [dismissedSuggestionIds, setDismissedSuggestionIds] = useState<string[]>([]);
    const [conditionSeverity, setConditionSeverity] = useState<SeverityLevel>("moderate");
    const [manualConditionName, setManualConditionName] = useState("");
    const [isSavingCondition, setIsSavingCondition] = useState(false);
    const [sessions, setSessions] = useState<TreatmentSession[]>([]);
    const [pricing, setPricing] = useState<PricingBreakdown | null>(null);
    const [activePlanId, setActivePlanId] = useState<string | null>(null);
    const [discountAmountInput, setDiscountAmountInput] = useState("");
    const [isApplyingDiscount, setIsApplyingDiscount] = useState(false);
    const [progress, setProgress] = useState<ProgressReport | null>(null);
    const [eventCount, setEventCount] = useState<number>(0);
    const [showCreateClientModal, setShowCreateClientModal] = useState(false);
    const [isCreatingClient, setIsCreatingClient] = useState(false);
    const [showEditClientModal, setShowEditClientModal] = useState(false);
    const [isUpdatingClient, setIsUpdatingClient] = useState(false);
    const [editClientFormError, setEditClientFormError] = useState<string | null>(null);
    const [editClientForm, setEditClientForm] = useState({
        fullName: "",
        phone: "",
        age: "",
        gender: "female",
        notes: "",
    });
    const [scheduleSessionIndex, setScheduleSessionIndex] = useState("");
    const [scheduleDateTime, setScheduleDateTime] = useState("");
    const [scheduleSessionError, setScheduleSessionError] = useState<string | null>(null);
    const [isSchedulingSession, setIsSchedulingSession] = useState(false);

    const [clientFormError, setClientFormError] = useState<string | null>(null);

    const [clientForm, setClientForm] = useState({
        fullName: "",
        phone: "",
        age: "",
        gender: "female",
        notes: "",
        startTreatmentNow: true,
    });

    const selectedClient = useMemo(
        () => clients.find((item) => item.id === selectedClientId) || null,
        [clients, selectedClientId]
    );

    const filteredClients = useMemo(() => {
        return clients.filter((client) => {
            const normalizedQuery = clientSearchQuery.trim().toLowerCase();
            const matchesSearch =
                normalizedQuery.length === 0 ||
                client.fullName.toLowerCase().includes(normalizedQuery) ||
                client.phone.toLowerCase().includes(normalizedQuery);

            const status = clientStatusMap[client.id] || "active";
            const matchesStatus = clientStatusFilter === "all" || status === clientStatusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [clients, clientSearchQuery, clientStatusFilter, clientStatusMap]);

    const refreshClientStatuses = useCallback(async (allClients: ClientProfile[]) => {
        const nextEntries = await Promise.all(
            allClients.map(async (client) => {
                const clientSessions = await mockClinicGateway.listSessions(client.id);
                return [client.id, getClientLifecycleStatus(clientSessions)] as const;
            })
        );
        setClientStatusMap(Object.fromEntries(nextEntries));
    }, []);

    const loadClientData = useCallback(async (clientId: string) => {
        const [newSuggestions, clientSessions, treatmentPlan, events, confirmed] = await Promise.all([
            mockClinicGateway.calculateConditionMatch(clientId),
            mockClinicGateway.listSessions(clientId),
            mockClinicGateway.getClientPlan(clientId),
            mockClinicGateway.getEvents(clientId),
            mockClinicGateway.listConfirmedConditions(clientId),
        ]);

        setSuggestions(newSuggestions);
        setSessions(clientSessions);
        setConfirmedConditions(confirmed);
        setEventCount(events.length);
        setClientStatusMap((prev) => ({ ...prev, [clientId]: getClientLifecycleStatus(clientSessions) }));

        if (treatmentPlan) {
            const pricingData = await mockClinicGateway.getPlanPricing(treatmentPlan.id);
            setPricing(pricingData);
            setActivePlanId(treatmentPlan.id);
            setDiscountAmountInput(String(treatmentPlan.discountAmount ?? 0));
        } else {
            setPricing(null);
            setActivePlanId(null);
            setDiscountAmountInput("");
        }

        const timeline = await mockClinicGateway.viewProgressTimeline(clientId);
        setProgress(timeline[timeline.length - 1] || null);
    }, []);

    const loadInitialData = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            await mockClinicGateway.getDashboard();
            const allClients = await mockClinicGateway.listClients();

            setClients(allClients);
            await refreshClientStatuses(allClients);

            if (allClients.length > 0) {
                const first = allClients[0].id;
                setSelectedClientId(first);
                await loadClientData(first);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error");
        } finally {
            setIsLoading(false);
        }
    }, [loadClientData, refreshClientStatuses]);

    /* initial load */
    useEffect(() => {
        void loadInitialData();
    }, [loadInitialData]);

    /* refresh when selecting a client */
    useEffect(() => {
        if (!selectedClientId) return;
        setDismissedSuggestionIds([]);
        void loadClientData(selectedClientId);
    }, [selectedClientId, loadClientData]);

    /* open modal from URL param */
    useEffect(() => {
        if (searchParams.get("createClient") === "1") {
            setShowCreateClientModal(true);
        }
    }, [searchParams]);

    useEffect(() => {
        if (!sessions.length) return;
        if (!scheduleSessionIndex) {
            const nextSession = sessions.find((session) => session.status !== "completed") || sessions[0];
            setScheduleSessionIndex(String(nextSession.sessionIndex));
        }
    }, [sessions, scheduleSessionIndex]);

    const resetClientForm = () => {
        setClientForm({
            fullName: "",
            phone: "",
            age: "",
            gender: "female",
            notes: "",
            startTreatmentNow: true,
        });
        setClientFormError(null);
    };

    const handleCreateClient = async () => {
        const ageNumber = Number(clientForm.age);

        if (!clientForm.fullName.trim() || !clientForm.phone.trim()) {
            setClientFormError("نام کلاینت و شماره تماس الزامی است.");
            return;
        }

        if (!Number.isFinite(ageNumber) || ageNumber <= 0) {
            setClientFormError("سن کلاینت باید یک عدد معتبر باشد.");
            return;
        }

        try {
            setIsCreatingClient(true);
            setClientFormError(null);

            const newClient = await mockClinicGateway.createClient({
                fullName: clientForm.fullName.trim(),
                phone: clientForm.phone.trim(),
                age: ageNumber,
                gender: clientForm.gender as ClientProfile["gender"],
                notes: clientForm.notes.trim() || undefined,
            });

            const allClients = await mockClinicGateway.listClients();
            setClients(allClients);

            setSelectedClientId(newClient.id);

            if (clientForm.startTreatmentNow) {
                await mockClinicGateway.generateTreatmentPlan(newClient.id);
            }

            await loadClientData(newClient.id);
            setShowCreateClientModal(false);

            resetClientForm();
        } catch (err) {
            setClientFormError(err instanceof Error ? err.message : "ثبت کلاینت انجام نشد.");
        } finally {
            setIsCreatingClient(false);
        }
    };

    const openEditClientModal = () => {
        if (!selectedClient) return;
        setEditClientForm({
            fullName: selectedClient.fullName,
            phone: selectedClient.phone,
            age: String(selectedClient.age),
            gender: selectedClient.gender,
            notes: selectedClient.notes || "",
        });
        setEditClientFormError(null);
        setShowEditClientModal(true);
    };

    const handleUpdateClient = async () => {
        if (!selectedClientId) return;
        const ageNumber = Number(editClientForm.age);

        if (!editClientForm.fullName.trim() || !editClientForm.phone.trim()) {
            setEditClientFormError("نام کلاینت و شماره تماس الزامی است.");
            return;
        }
        if (!Number.isFinite(ageNumber) || ageNumber <= 0) {
            setEditClientFormError("سن کلاینت باید یک عدد معتبر باشد.");
            return;
        }

        try {
            setIsUpdatingClient(true);
            setEditClientFormError(null);
            await mockClinicGateway.updateClient(selectedClientId, {
                fullName: editClientForm.fullName.trim(),
                phone: editClientForm.phone.trim(),
                age: ageNumber,
                gender: editClientForm.gender as ClientProfile["gender"],
                notes: editClientForm.notes.trim() || undefined,
            });

            const allClients = await mockClinicGateway.listClients();
            setClients(allClients);
            setShowEditClientModal(false);
        } catch (err) {
            setEditClientFormError(err instanceof Error ? err.message : "ویرایش کلاینت انجام نشد.");
        } finally {
            setIsUpdatingClient(false);
        }
    };

    const handleConfirmSuggestedCondition = async (conditionId: string) => {
        if (!selectedClientId) return;
        try {
            setIsSavingCondition(true);
            await mockClinicGateway.confirmCondition(selectedClientId, conditionId, conditionSeverity);
            await loadClientData(selectedClientId);
        } finally {
            setIsSavingCondition(false);
        }
    };

    const handleAddManualCondition = async () => {
        if (!selectedClientId || !manualConditionName.trim()) return;
        try {
            setIsSavingCondition(true);
            await mockClinicGateway.addManualCondition(selectedClientId, manualConditionName.trim(), conditionSeverity);
            setManualConditionName("");
            await loadClientData(selectedClientId);
        } finally {
            setIsSavingCondition(false);
        }
    };

    const handleGenerateTreatmentPlan = async () => {
        if (!selectedClientId) return;

        const plan = await mockClinicGateway.generateTreatmentPlan(selectedClientId);
        const pricingInfo = await mockClinicGateway.getPlanPricing(plan.id);

        setActivePlanId(plan.id);
        setDiscountAmountInput(String(plan.discountAmount ?? 0));
        setPricing(pricingInfo);

        const newSessions = await mockClinicGateway.listSessions(selectedClientId);
        setSessions(newSessions);
    };

    const handleApplyDiscount = async () => {
        if (!activePlanId) return;
        const discount = Number(discountAmountInput);
        if (!Number.isFinite(discount) || discount < 0) return;

        try {
            setIsApplyingDiscount(true);
            const pricingInfo = await mockClinicGateway.applyDiscount(activePlanId, discount);
            setPricing(pricingInfo);
        } finally {
            setIsApplyingDiscount(false);
        }
    };

    const handleCompleteNextSession = async () => {
        if (!selectedClientId) return;

        const next = sessions.find((s) => s.status !== "completed");
        if (!next) return;

        await mockClinicGateway.executeSession(next.id, {
            performedProcedureIds: next.performedProcedureIds.length
                ? next.performedProcedureIds
                : ["procedure_1"],
            notes: "mock execution from workspace",
        });

        await mockClinicGateway.completeSession(next.id);
        await loadClientData(selectedClientId);
    };

    const handleRegisterHomeCare = async () => {
        if (!selectedClientId) return;

        const routines = await mockClinicGateway.viewHomeCarePlan(selectedClientId);
        if (routines.length === 0) {
            await mockClinicGateway.defineHomeCareRoutine(selectedClientId, [
                {
                    title: "Night cleanser",
                    instructions: "Use once every night",
                    frequency: "daily_once",
                },
            ]);
        }

        const final = await mockClinicGateway.viewHomeCarePlan(selectedClientId);
        if (!final[0]) return;

        await mockClinicGateway.registerHomeCareAction(selectedClientId, {
            routineItemId: final[0].id,
            date: new Date().toISOString(),
            completed: true,
            note: "logged from mock workspace",
        });

        const newProgress = await mockClinicGateway.trackProgress(selectedClientId);
        setProgress(newProgress);

        await loadClientData(selectedClientId);
    };

    const handleRescheduleSession = async () => {
        if (!activePlanId) return;
        const sessionIndex = Number(scheduleSessionIndex);
        if (!Number.isFinite(sessionIndex) || sessionIndex <= 0 || !scheduleDateTime) {
            setScheduleSessionError("شماره جلسه و زمان معتبر وارد کنید.");
            return;
        }

        try {
            setIsSchedulingSession(true);
            setScheduleSessionError(null);
            await mockClinicGateway.scheduleSession(
                activePlanId,
                sessionIndex,
                new Date(scheduleDateTime).toISOString()
            );
            if (selectedClientId) {
                await loadClientData(selectedClientId);
            }
        } catch (err) {
            setScheduleSessionError(err instanceof Error ? err.message : "زمان‌بندی جلسه انجام نشد.");
        } finally {
            setIsSchedulingSession(false);
        }
    };

    const handleResetMock = async () => {
        await mockClinicGateway.resetMockData();
        await loadInitialData();
    };

    /* ======================================================================================
        UI SECTION
    ====================================================================================== */

    if (isLoading) {
        return (
            <div className="space-y-4 py-6">
                <Card>
                    <div className="p-6">
                        <TextArea variant="subtitle">در حال بارگذاری محیط...</TextArea>
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6 py-6">

            {/* ------------------ Modal: Create Client ------------------ */}
            <Modal
                open={showCreateClientModal}
                onClose={() => {
                    setShowCreateClientModal(false);
                    resetClientForm();
                }}
                title="ثبت کلاینت جدید"
                description="ورود به فرایند درمان فقط توسط کارشناس انجام می‌شود."
                size="lg"
            >
                <div className="space-y-4">
                    <Input
                        id="client-full-name"
                        label="نام و نام خانوادگی"
                        value={clientForm.fullName}
                        onChange={(e) => setClientForm((p) => ({...p, fullName: e.target.value}))}
                        placeholder="مثلا: سارا رضایی"
                        required
                    />

                    <Input
                        id="client-phone"
                        label="شماره تماس"
                        value={clientForm.phone}
                        onChange={(e) => setClientForm((p) => ({...p, phone: e.target.value}))}
                        placeholder="09xxxxxxxxx"
                        required
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                            id="client-age"
                            label="سن"
                            type="number"
                            min={1}
                            value={clientForm.age}
                            onChange={(e) => setClientForm((p) => ({...p, age: e.target.value}))}
                            placeholder="28"
                            required
                        />

                        <Select
                            id="client-gender"
                            label="جنسیت"
                            value={clientForm.gender}
                            onChange={(value) => setClientForm((p) => ({...p, gender: value}))}
                            options={[
                                {value: "female", label: "زن"},
                                {value: "male", label: "مرد"},
                                {value: "other", label: "سایر"},
                            ]}
                        />
                    </div>

                    <Textarea
                        id="client-notes"
                        label="یادداشت"
                        value={clientForm.notes}
                        onChange={(e) => setClientForm((p) => ({...p, notes: e.target.value}))}
                        placeholder="توضیح کوتاه درباره وضعیت اولیه کلاینت"
                    />

                    <label
                        className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={clientForm.startTreatmentNow}
                            onChange={(e) => setClientForm((p) => ({...p, startTreatmentNow: e.target.checked}))}
                            className="h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-300"
                        />
                        <span className="text-neutral-800 text-body2">
              شروع درمان از همین الان
            </span>
                    </label>

                    {clientFormError && (
                        <p className="text-error-600 text-body2" role="alert">
                            {clientFormError}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-1">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setShowCreateClientModal(false);
                                resetClientForm();
                            }}
                        >
                            انصراف
                        </Button>

                        <Button onClick={handleCreateClient} isLoading={isCreatingClient}>
                            ثبت کلاینت
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* ------------------ Modal: Edit Client ------------------ */}
            <Modal
                open={showEditClientModal}
                onClose={() => setShowEditClientModal(false)}
                title="ویرایش کلاینت"
                description="اطلاعات پایه کلاینت را به‌روزرسانی کنید."
                size="lg"
            >
                <div className="space-y-4">
                    <Input
                        id="edit-client-full-name"
                        label="نام و نام خانوادگی"
                        value={editClientForm.fullName}
                        onChange={(e) => setEditClientForm((prev) => ({...prev, fullName: e.target.value}))}
                        required
                    />
                    <Input
                        id="edit-client-phone"
                        label="شماره تماس"
                        value={editClientForm.phone}
                        onChange={(e) => setEditClientForm((prev) => ({...prev, phone: e.target.value}))}
                        required
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                            id="edit-client-age"
                            label="سن"
                            type="number"
                            min={1}
                            value={editClientForm.age}
                            onChange={(e) => setEditClientForm((prev) => ({...prev, age: e.target.value}))}
                            required
                        />
                        <Select
                            id="edit-client-gender"
                            label="جنسیت"
                            value={editClientForm.gender}
                            onChange={(value) => setEditClientForm((prev) => ({...prev, gender: value}))}
                            options={[
                                {value: "female", label: "زن"},
                                {value: "male", label: "مرد"},
                                {value: "other", label: "سایر"},
                            ]}
                        />
                    </div>
                    <Textarea
                        id="edit-client-notes"
                        label="یادداشت"
                        value={editClientForm.notes}
                        onChange={(e) => setEditClientForm((prev) => ({...prev, notes: e.target.value}))}
                    />

                    {editClientFormError && (
                        <p className="text-body2 text-error-600" role="alert">
                            {editClientFormError}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-1">
                        <Button variant="secondary" onClick={() => setShowEditClientModal(false)}>
                            انصراف
                        </Button>
                        <Button onClick={handleUpdateClient} isLoading={isUpdatingClient}>
                            ذخیره تغییرات
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* ------------------ Header ------------------ */}
            <Card
                className="border-none bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400 text-white shadow-lg shadow-neutral-900/20">
                <div className="space-y-3 p-6">
                    <TextArea variant="title" className="text-white">
                        محیط کارشناس
                    </TextArea>
                    <TextArea variant="body" className="text-white/90">
                        مدیریت کلاینت‌ها، درمان‌ها و جلسه‌ها—all in one place.
                    </TextArea>
                </div>
            </Card>

            {/* ------------------ Error ------------------ */}
            {error && (
                <Card className="border border-error-200 bg-error-50">
                    <div className="p-5">
                        <TextArea variant="body" className="text-error-600">
                            {error}
                        </TextArea>
                    </div>
                </Card>
            )}

            {/* ------------------ Select Client ------------------ */}
            <Card className="border-neutral-100 bg-white">
                <div className="space-y-5 p-5">
                    <div className="flex items-center justify-between">
                        <TextArea variant="subtitle">انتخاب کلاینت</TextArea>
                        <div className="flex gap-2">
                            <Button size="sm" variant="secondary" onClick={openEditClientModal} disabled={!selectedClientId}>
                                ویرایش
                            </Button>
                            <Button size="sm" onClick={() => setShowCreateClientModal(true)}>
                                + کلاینت جدید
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Input
                            id="client-search"
                            label="جستجوی کلاینت"
                            value={clientSearchQuery}
                            onChange={(event) => setClientSearchQuery(event.target.value)}
                            placeholder="نام یا شماره تماس"
                        />
                        <Select
                            id="client-status-filter"
                            label="فیلتر وضعیت"
                            value={clientStatusFilter}
                            onChange={(value) => setClientStatusFilter(value as "all" | ClientLifecycleStatus)}
                            options={[
                                { value: "all", label: "همه وضعیت‌ها" },
                                { value: "active", label: "Active" },
                                { value: "in_treatment", label: "InTreatment" },
                                { value: "completed", label: "Completed" },
                            ]}
                        />
                    </div>

                    <Select
                        value={selectedClientId}
                        onChange={setSelectedClientId}
                        options={filteredClients.map((client) => ({
                            value: client.id,
                            label: `${client.fullName} - ${client.phone}`,
                        }))}
                        placeholder={filteredClients.length ? "انتخاب کلاینت..." : "کلاینتی پیدا نشد"}
                    />

                    <div className="space-y-2">
                        {filteredClients.slice(0, 5).map((client) => {
                            const status = clientStatusMap[client.id] || "active";
                            return (
                                <button
                                    key={client.id}
                                    type="button"
                                    onClick={() => setSelectedClientId(client.id)}
                                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-right transition ${
                                        selectedClientId === client.id
                                            ? "border-primary-300 bg-primary-50"
                                            : "border-neutral-200 bg-white hover:border-primary-200 hover:bg-primary-50/40"
                                    }`}
                                >
                                    <div className="space-y-0.5">
                                        <TextArea variant="body2">{client.fullName}</TextArea>
                                        <TextArea variant="caption">{client.phone}</TextArea>
                                    </div>
                                    <Badge
                                        variant={
                                            status === "completed"
                                                ? "success"
                                                : status === "in_treatment"
                                                    ? "warning"
                                                    : "neutral"
                                        }
                                    >
                                        {status === "completed"
                                            ? "Completed"
                                            : status === "in_treatment"
                                                ? "InTreatment"
                                                : "Active"}
                                    </Badge>
                                </button>
                            );
                        })}
                    </div>

                    <div className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2">
                        <TextArea variant="caption" className="text-neutral-700">
                            کلاینت بدون اقدام کارشناس امکان ورود به درمان ندارد.
                        </TextArea>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Button variant="secondary" onClick={() => router.push("/history")}>
                            تایم‌لاین
                        </Button>
                        <Button variant="secondary" onClick={() => router.push("/diseases")}>
                            بیماری‌ها
                        </Button>
                    </div>
                </div>
            </Card>

            {/* ------------------ Stats ------------------ */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Card className="border-neutral-100 bg-white">
                    <div className="space-y-1 rounded-lg border border-primary-100 bg-primary-50 p-4">
                        <TextArea variant="small" className="text-primary-700">تعداد Eventها</TextArea>
                        <TextArea variant="subtitle">{eventCount}</TextArea>
                    </div>
                </Card>

                <Card className="border-neutral-100 bg-white">
                    <div className="space-y-1 rounded-lg border border-secondary-200 bg-secondary-50/70 p-4">
                        <TextArea variant="small" className="text-secondary-700">جلسات تکمیل‌شده</TextArea>
                        <TextArea variant="subtitle">
                            {sessions.filter((s) => s.status === "completed").length}
                        </TextArea>
                    </div>
                </Card>
            </div>

            {/* ------------------ Suggestions ------------------ */}
            <Card className="border-neutral-100 bg-white">
                <div className="space-y-4 p-5">
                    <div className="flex items-center justify-between">
                        <TextArea variant="subtitle">تشخیص کمکی</TextArea>
                        <Button size="sm" onClick={() => selectedClientId && loadClientData(selectedClientId)}>
                            محاسبه مجدد
                        </Button>
                    </div>

                    <div className="space-y-3">
                        {suggestions.map((item) => (
                            <div
                                key={item.conditionId}
                                className="flex items-center justify-between rounded-xl border border-primary-200 bg-primary-50 px-4 py-3"
                            >
                                <TextArea variant="body">{item.conditionName}</TextArea>
                                <Badge variant="info">{item.matchPercent}%</Badge>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            {/* ------------------ Pricing ------------------ */}
            <Card className="border-neutral-100 bg-white">
                <div className="space-y-4 p-5">
                    <TextArea variant="subtitle">هزینه Treatment Plan</TextArea>

                    {pricing ? (
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <TextArea variant="body">جمع</TextArea>
                                <TextArea variant="body">{pricing.subtotal.toLocaleString()} تومان</TextArea>
                            </div>

                            <div className="flex justify-between">
                                <TextArea variant="body">تخفیف</TextArea>
                                <TextArea variant="body">{pricing.discountAmount.toLocaleString()} تومان</TextArea>
                            </div>

                            <div className="flex justify-between border-t border-neutral-200 pt-2">
                                <TextArea variant="subtitle">مبلغ نهایی</TextArea>
                                <TextArea variant="subtitle">{pricing.total.toLocaleString()} تومان</TextArea>
                            </div>
                        </div>
                    ) : (
                        <TextArea variant="body">هنوز Treatment Plan ساخته نشده است.</TextArea>
                    )}

                    <Button variant="secondary" onClick={handleGenerateTreatmentPlan}>
                        ساخت/بازیابی Treatment Plan
                    </Button>
                </div>
            </Card>

            {/* ------------------ Sessions ------------------ */}
            <Card className="border-neutral-100 bg-white">
                <div className="space-y-4 p-5">
                    <TextArea variant="subtitle">وضعیت جلسات</TextArea>

                    <div className="space-y-3">
                        {sessions.map((s) => (
                            <div
                                key={s.id}
                                className="flex items-center justify-between rounded-xl bg-neutral-50 px-4 py-3"
                            >
                                <TextArea variant="body">جلسه {s.sessionIndex}</TextArea>
                                <Badge variant={statusVariant[s.status]}>
                                    {statusLabel[s.status]}
                                </Badge>
                            </div>
                        ))}
                    </div>

                    <Button onClick={handleCompleteNextSession}>تکمیل جلسه بعدی</Button>
                </div>
            </Card>

            {/* ------------------ Progress ------------------ */}
            <Card className="border-neutral-100">
                <div className="space-y-4 p-5">
                    <TextArea variant="subtitle">پایش پیشرفت</TextArea>

                    {progress ? (
                        <div className="space-y-4">
                            <div>
                                <TextArea variant="small">پیشرفت کلی</TextArea>
                                <Progress value={progress.overallProgressScore} max={100} showLabel/>
                            </div>

                            <div>
                                <TextArea variant="small">امتیاز پایبندی</TextArea>
                                <Progress value={progress.adherenceScore} max={100} showLabel variant="success"/>
                            </div>

                            <TextArea variant="caption">{progress.summary}</TextArea>
                        </div>
                    ) : (
                        <TextArea variant="body">گزارش پیشرفت موجود نیست.</TextArea>
                    )}

                    <Button variant="secondary" onClick={handleRegisterHomeCare}>
                        ثبت Home Care Log امروز
                    </Button>
                </div>
            </Card>

            {/* ------------------ Reset ------------------ */}
            <Card className="border border-warning-200 bg-warning-50/70">
                <div className="space-y-4 p-5">
                    <TextArea variant="subtitle">مدیریت Mock Data</TextArea>
                    <TextArea variant="caption">
                        با Reset تمام داده‌ها به حالت اولیه برمی‌گردند.
                    </TextArea>

                    <Button variant="danger" fullWidth onClick={handleResetMock}>
                        Reset Mock Data
                    </Button>
                </div>
            </Card>

            {/* ------------------ Active Client ------------------ */}
            {selectedClient && (
                <Card className="border-neutral-200 bg-neutral-50">
                    <div className="space-y-2 p-4">
                        <TextArea variant="small" className="text-neutral-600">
                            کلاینت فعال
                        </TextArea>

                        <div className="space-y-1">
                            <TextArea variant="subtitle" className="text-neutral-900">
                                {selectedClient.fullName}
                            </TextArea>

                            <TextArea variant="caption" className="text-neutral-700">
                                {selectedClient.phone}
                            </TextArea>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
}

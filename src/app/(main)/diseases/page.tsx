"use client";

import React from "react";
import {useRouter} from "next/navigation";
import {SearchBar} from "@/shared/ui/search-bar";
import {
    useDiseasesPageController,
} from "@/modules/disease";
import {
    AddDiseaseButton,
    DiseaseDeleteModal,
    DiseaseFormModal,
    DiseasesEmptyState,
    DiseasesOverviewCard,
    DiseasesQueryState,
    DiseasesTabsSection,
} from "./_components";

export default function DiseasesPage() {
    const router = useRouter();
    const {
        isLoading,
        isError,
        searchQuery,
        setSearchQuery,
        formOpen,
        form,
        symptomsInput,
        categoryOrder,
        categoryTabs,
        groupedDiseases,
        editTarget,
        deleteTarget,
        isSubmitting,
        isDeleting,
        diseasesCount,
        categoryCount,
        symptomCount,
        filteredDiseasesCount,
        setFormOpen,
        setForm,
        setSymptomsInput,
        setDeleteTarget,
        openCreate,
        openEdit,
        handleSave,
        handleDelete,
    } = useDiseasesPageController();

    return (
        <div className="space-y-4 py-4 pb-24">
            <DiseaseFormModal
                open={formOpen}
                title={editTarget ? "ویرایش بیماری" : "افزودن بیماری جدید"}
                isEdit={Boolean(editTarget)}
                form={form}
                symptomsInput={symptomsInput}
                categoryOrder={categoryOrder}
                isSubmitting={isSubmitting}
                onClose={() => setFormOpen(false)}
                onSave={handleSave}
                onFormChange={setForm}
                onSymptomsInputChange={setSymptomsInput}
            />

            <DiseaseDeleteModal
                target={deleteTarget}
                isDeleting={isDeleting}
                onClose={() => setDeleteTarget(null)}
                onConfirm={handleDelete}
            />

            <DiseasesOverviewCard
                diseasesCount={diseasesCount}
                categoryCount={categoryCount}
                symptomCount={symptomCount}
            />

            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="جستجوی نام بیماری، علائم یا دسته‌بندی..."
                className="bg-white shadow-soft"
            />

            {isLoading ? (
                <DiseasesQueryState state="loading"/>
            ) : isError ? (
                <DiseasesQueryState state="error"/>
            ) : (
                <DiseasesTabsSection
                    categoryTabs={categoryTabs}
                    categoryOrder={categoryOrder}
                    groupedDiseases={groupedDiseases}
                    onDiseasePress={(disease) => router.push(`/diseases/${disease.id}`)}
                    onDiseaseEdit={openEdit}
                    onDiseaseDelete={setDeleteTarget}
                />
            )}

            {!isLoading && filteredDiseasesCount === 0 && <DiseasesEmptyState/>}

            <AddDiseaseButton onClick={openCreate}/>
        </div>
    );
}

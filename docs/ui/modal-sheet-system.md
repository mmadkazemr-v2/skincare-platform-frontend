# Modals and Sheets - SkinCare UI Kit

## Why It Matters

In treatment workflows, Modal and Sheet components must protect focus, avoid anxiety, and keep medical decisions clear.

## Components

- Base dialog: `src/shared/ui/feedback/modal/Modal.tsx`
- Confirmation dialog: `src/shared/ui/feedback/modal/ConfirmationModal.tsx`
- Alert dialog: `src/shared/ui/feedback/modal/AlertModal.tsx`
- Image analysis dialog (zoomable): `src/shared/ui/feedback/modal/ImageAnalysisModal.tsx`
- Treatment session dialog: `src/shared/ui/feedback/modal/TreatmentSessionModal.tsx`
- Bottom sheet: `src/shared/ui/feedback/sheet/BottomSheet.tsx`
- Option sheet: `src/shared/ui/feedback/sheet/OptionSheet.tsx`

## Specs Applied

- Modal width desktop: `max-w-[480px]` (`md` size)
- Mobile width: `w-[90%]`
- Modal radius: `16px`
- Modal padding: `24px` (`p-6`)
- Overlay: `bg-black/45`
- Shadow: `0 20px 40px rgba(0,0,0,0.15)`
- Bottom sheet radius: `20px 20px 0 0`
- Bottom sheet max height: `80vh`
- Handle: `36px x 4px`

## UX Rules Embedded

- One key decision per modal
- Quick dismiss with overlay and Escape key
- Zoomable skin images in analysis modal
- Confirmation modal for destructive actions
- Option picker uses bottom sheet for mobile-friendly flow

## App Usage Added

- Logout confirmation modal in profile page
- Skin type option sheet in scan page
- Image analysis details modal in scan page
- Treatment session modal trigger in scan page

import {cn} from "@/src/shared/utils/cn";

export function Skeleton({
                             className,
                         }: {
    className?: string;
}) {
    return (
        <div
            className={cn(
                "animate-pulse rounded-md bg-gray-200",
                className
            )}
        />
    );
}

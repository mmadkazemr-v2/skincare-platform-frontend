import {Card} from "@/shared/ui/card/Card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {Input} from "@/shared/ui/input/Input";
import {Button} from "@/shared/ui/button/Button";
import {Skeleton} from "@/shared/ui/skeleton/Skeleton";

export default function HomePage() {
    return (
        <div className="space-y-6 py-6">
            <TextArea variant="title">SkinCare Platform</TextArea>

            <Card className="space-y-4">
                <TextArea>Test UI Components</TextArea>

                <Input placeholder="نام کاربر..."/>

                <Button fullWidth>ورود</Button>

                <Button variant="secondary" fullWidth>
                    انصراف
                </Button>

                <Skeleton className="h-4 w-full"/>
            </Card>
        </div>
    );
}

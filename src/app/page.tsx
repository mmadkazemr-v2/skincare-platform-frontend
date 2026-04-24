import {Card} from "@/src/shared/ui/card/Card";
import {Input} from "@/src/shared/ui/input/Input";
import {Button} from "@/src/shared/ui/button/Button";
import {Skeleton} from "@/src/shared/ui/skeleton/Skeleton";
import {Text} from "@/src/shared/ui/typography/Text";

export default function HomePage() {
    return (
        <div className="space-y-6 py-6">
            <Text variant="title">SkinCare Platform</Text>

            <Card className="space-y-4">
                <Text>Test UI Components</Text>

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

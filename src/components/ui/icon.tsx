import * as Icons from "lucide-react";
import type { LucideProps } from "lucide-react";

export type IconName = keyof typeof Icons;

export const Icon = ({ name, ...props }: { name: IconName } & LucideProps) => {
    const LucideIcon = Icons[name] as React.FC<LucideProps>;
    if (!LucideIcon) return null;
    return <LucideIcon {...props} />;
};

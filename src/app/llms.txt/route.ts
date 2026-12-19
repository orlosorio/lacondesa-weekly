import { machineText } from "@/lib/guide/machine";
export const dynamic = "force-static";
export const revalidate = 600;
export const GET = () => machineText(false);

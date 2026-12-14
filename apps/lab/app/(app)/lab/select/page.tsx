import { devOnly } from "@/app/routes/dev-only";
import { LabSelectPage } from "@/pages/lab";

export default devOnly(LabSelectPage);

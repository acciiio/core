import { devOnly } from "@/app/routes/dev-only";
import { LabEntryPage } from "@/pages/lab";
export default devOnly(LabEntryPage);

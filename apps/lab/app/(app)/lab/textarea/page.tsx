import { devOnly } from "@/app/routes/dev-only";
import { LabTextareaPage } from "@/pages/lab";

export default devOnly(LabTextareaPage);

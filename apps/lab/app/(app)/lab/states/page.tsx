import { devOnly } from "@/app/routes/dev-only";
import { LabStatesPage } from "@/pages/lab";
export default devOnly(LabStatesPage);

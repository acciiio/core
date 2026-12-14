import { devOnly } from "@/app/routes/dev-only";
import { LabEditingPage } from "@/pages/lab";
export default devOnly(LabEditingPage);

import { devOnly } from "@/app/routes/dev-only";
import { LabControlsPage } from "@/pages/lab";
export default devOnly(LabControlsPage);

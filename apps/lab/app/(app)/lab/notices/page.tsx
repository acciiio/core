import { devOnly } from "@/app/routes/dev-only";
import { LabNoticesPage } from "@/pages/lab";
export default devOnly(LabNoticesPage);

import { devOnly } from "@/app/routes/dev-only";
import { LabLayoutPage } from "@/pages/lab";
export default devOnly(LabLayoutPage);

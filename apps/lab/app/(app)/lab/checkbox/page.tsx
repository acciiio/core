import { devOnly } from "@/app/routes/dev-only";
import { LabCheckboxPage } from "@/pages/lab";

export default devOnly(LabCheckboxPage);

import { devOnly } from "@/app/routes/dev-only";
import { LabSwitchPage } from "@/pages/lab";

export default devOnly(LabSwitchPage);

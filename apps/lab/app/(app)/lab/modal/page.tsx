import { devOnly } from "@/app/routes/dev-only";
import { LabModalPage } from "@/pages/lab";

export default devOnly(LabModalPage);

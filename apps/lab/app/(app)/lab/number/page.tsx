import { devOnly } from "@/app/routes/dev-only";
import { LabNumberPage } from "@/pages/lab";

export default devOnly(LabNumberPage);

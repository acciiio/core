import { devOnly } from "@/app/routes/dev-only";
import { LabInputPage } from "@/pages/lab";

export default devOnly(LabInputPage);

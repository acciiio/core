import { devOnly } from "@/app/routes/dev-only";
import { LabAutocompletePage } from "@/pages/lab";

export default devOnly(LabAutocompletePage);

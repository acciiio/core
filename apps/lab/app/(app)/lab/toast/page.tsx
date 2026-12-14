import { devOnly } from "@/app/routes/dev-only";
import { LabToastPage } from "@/pages/lab";

export default devOnly(LabToastPage);

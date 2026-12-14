import { devOnly } from "@/app/routes/dev-only";
import { LabButtonPage } from "@/pages/lab";

export default devOnly(LabButtonPage);

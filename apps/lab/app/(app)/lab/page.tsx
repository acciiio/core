import { devOnly } from "@/app/routes/dev-only";
import { LabPage } from "@/pages/lab";

export default devOnly(LabPage);

import { devOnly } from "@/app/routes/dev-only";
import { LabDatePage } from "@/pages/lab";

export default devOnly(LabDatePage);

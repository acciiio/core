import { devOnly } from "@/app/routes/dev-only";
import { LabTimePage } from "@/pages/lab";

export default devOnly(LabTimePage);

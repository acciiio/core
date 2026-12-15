import { devOnly } from "@/app/routes/dev-only";
import { LabFilesPage } from "@/pages/lab";
export default devOnly(LabFilesPage);

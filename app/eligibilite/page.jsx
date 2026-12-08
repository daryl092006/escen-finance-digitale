import Link from "next/link";
import AdmissionForm from "../../components/AdmissionForm";

export const metadata = { title: "Vérifier mon éligibilité – Executive Master Finance Digitale – ESCEN" };

export default function EligibilityPage() {
  return (
    <main className="w eligibility">
      <Link href="/#eligibilite">← Retour au programme</Link>
      <h1>Mon éligibilité au master</h1>
      <div className="card"><AdmissionForm /></div>
    </main>
  );
}

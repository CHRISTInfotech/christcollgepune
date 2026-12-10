import PageHeader from '../../components/PageHeader';
import Seo from '../../components/Seo';
import CentreHeroCard from '../../components/CentreHeroCard';
import PdfFlipBook from '../../components/PdfFlipBook';
import insurancePdf from '../../assets/studentlife/insurance/Students Insurance 2026-27_20260819101408.pdf';

export default function StudentsInsurance202627() {
  return (
    <>
      <Seo
        title="Students Insurance 2026-27"
        description="View or download the Christ College, Pune Students Insurance 2026-27 document covering the student insurance scheme for the academic year."
      />
      <PageHeader breadcrumbs={[{ label: 'Centres & Cells' }, { label: 'Students Insurance 2026-27' }]} />

      <CentreHeroCard
        title="Students Insurance 2026-27"
        tagline="Student Welfare & Campus Coverage"
        monogram="SI"
      />

      <section className="mx-auto max-w-[1200px] px-6 py-10 sm:py-12">
        <p className="text-cc-text-body">
          Details of the student insurance scheme for the 2026&ndash;27 academic year at Christ
          College, Pune.
        </p>
        <div className="mt-6">
          <PdfFlipBook fileUrl={insurancePdf} title="Students Insurance 2026-27" />
        </div>
      </section>
    </>
  );
}

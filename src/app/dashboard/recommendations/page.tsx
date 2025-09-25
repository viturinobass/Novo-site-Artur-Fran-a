import RecommendationsView from './recommendations-view';

export default function RecommendationsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Recomendações Personalizadas com IA
        </h1>
        <p className="text-muted-foreground mt-2">
          Descreva seus interesses e o que você praticou recentemente. Nossa IA
          encontrará as melhores aulas para o seu momento.
        </p>
      </div>
      <RecommendationsView />
    </div>
  );
}

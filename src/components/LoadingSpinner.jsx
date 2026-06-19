const LoadingSpinner = ({ label = "Loading experience..." }) => (
  <div className="flex min-h-[240px] items-center justify-center">
    <div className="flex flex-col items-center gap-4 text-center text-white/80">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      <p className="text-sm uppercase tracking-[0.35em]">{label}</p>
    </div>
  </div>
);

export default LoadingSpinner;

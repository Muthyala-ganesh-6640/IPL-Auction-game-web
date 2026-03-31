const Timer = ({ seconds }) => {
  const alert = seconds <= 5;
  return (
    <div className={`rounded-full px-6 py-2 text-2xl font-black ${alert ? "bg-rose-500 text-white animate-pulse" : "bg-cyan-500 text-slate-900"}`}>
      {seconds}s
    </div>
  );
};

export default Timer;

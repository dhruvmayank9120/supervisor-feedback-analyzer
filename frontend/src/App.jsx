import { useState } from "react";
import axios from "axios";

function App() {

  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyzeTranscript = async () => {

    if (!transcript.trim()) {

      alert("Please paste a transcript first.");

      return;
    }

    try {

      setLoading(true);

      setResult(null);

      const response = await axios.post(
        "http://localhost:5000/api/analysis",
        {
          transcript,
        }
      );

      setResult(response.data.data);

    } catch (error) {

      console.log(error);

      alert("Analysis failed. Please try again.");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#111827] text-white overflow-hidden">

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">

        <div className="text-center mb-12">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300 text-sm mb-6 backdrop-blur-xl">
            AI Powered Analysis System
          </div>

          <h1 className="text-6xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
            Supervisor Feedback Analyzer
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Analyze supervisor transcripts with local AI models using Ollama and
            generate structured psychological assessments.
          </p>

        </div>

        {/* INPUT SECTION */}

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl transition-all duration-500 hover:border-blue-500/20">

          <div className="flex items-center justify-between mb-5">

            <h2 className="text-2xl font-bold text-white">
              Transcript Input
            </h2>

            <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-300 text-sm">
              Ollama Connected
            </div>

          </div>

          {/* SAMPLE BUTTONS */}

          <div className="flex flex-wrap gap-3 mb-5">

            <button
              onClick={() =>
                setTranscript(
                  "Karthik is very sincere and reliable. He maintains production tracking daily and sends updates every evening. He also helped reduce cycle time by suggesting layout improvements near CNC machines. However, he usually follows instructions and rarely pushes back with alternative ideas."
                )
              }
              className="px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 hover:bg-blue-500/20 transition-all duration-300 hover:scale-105"
            >
              Load Sample 1
            </button>

            <button
              onClick={() =>
                setTranscript(
                  "Meena created an order tracker and identified high rejection rates in Line 3. She also built a dispatch risk alert system that helped save an important shipment. However, the supervisor believes she spends too much time in Excel instead of on the floor."
                )
              }
              className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 hover:bg-purple-500/20 transition-all duration-300 hover:scale-105"
            >
              Load Sample 2
            </button>

            <button
              onClick={() =>
                setTranscript(
                  "Anil handles production meetings, retailer complaints, and production scheduling. He is extremely helpful and reduced complaint closure time significantly. However, most systems depend entirely on him personally."
                )
              }
              className="px-4 py-2 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-300 hover:bg-pink-500/20 transition-all duration-300 hover:scale-105"
            >
              Load Sample 3
            </button>

          </div>

          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Paste supervisor transcript here..."
            className="
              w-full
              h-72
              bg-[#020617]/70
              border border-white/10
              rounded-2xl
              p-5
              text-gray-200
              placeholder:text-gray-500
              outline-none
              resize-none
              text-[15px]
              leading-7
              transition-all
              duration-300
              focus:border-blue-500/40
              focus:shadow-[0_0_30px_rgba(59,130,246,0.15)]
            "
          />

          <button
            onClick={analyzeTranscript}
            disabled={loading}
            className="
              mt-6
              w-full
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-blue-600
              to-indigo-600
              hover:from-blue-500
              hover:to-indigo-500
              transition-all
              duration-300
              font-bold
              text-lg
              shadow-xl
              hover:scale-[1.01]
              active:scale-[0.99]
              disabled:opacity-70
              disabled:cursor-not-allowed
            "
          >

            {
              loading ? (

                <div className="flex items-center justify-center gap-3">

                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>

                  <span>
                    Analyzing Transcript...
                  </span>

                </div>

              ) : (

                "Run AI Analysis"
              )
            }

          </button>

        </div>

        {/* RESULTS */}

        {
          result && (

            <div className="mt-10 space-y-8 animate-[fadeIn_0.5s_ease]">

              {/* SCORE CARD */}

              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-gray-400 mb-2">
                      Overall Performance Score
                    </p>

                    <h2 className="text-5xl font-black text-blue-400">
                      {result.score?.value}/10
                    </h2>

                  </div>

                  <div className="text-right">

                    <p className="text-2xl font-bold">
                      {result.score?.label}
                    </p>

                    <p className="text-gray-400 mt-2 max-w-md">
                      {result.score?.reasoning}
                    </p>

                  </div>

                </div>

              </div>

              {/* EVIDENCE */}

              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

                <h2 className="text-3xl font-bold mb-6">
                  Extracted Evidence
                </h2>

                <div className="space-y-5">

                  {
                    result.evidence?.map((item, index) => (

                      <div
                        key={index}
                        className="bg-[#020617]/70 border border-white/10 rounded-2xl p-5"
                      >

                        <div className="flex items-center justify-between mb-3">

                          <span className={`
                            px-3 py-1 rounded-full text-sm font-semibold

                            ${
                              item.signal === "positive"
                                ? "bg-green-500/10 text-green-300"
                                : item.signal === "negative"
                                ? "bg-red-500/10 text-red-300"
                                : "bg-gray-500/10 text-gray-300"
                            }
                          `}>
                            {item.signal}
                          </span>

                        </div>

                        <p className="text-gray-200 italic mb-4">
                          "{item.quote}"
                        </p>

                        <p className="text-gray-400 leading-7">
                          {item.interpretation}
                        </p>

                      </div>
                    ))
                  }

                </div>

              </div>

              {/* KPI */}

              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

                <h2 className="text-3xl font-bold mb-6">
                  KPI Mapping
                </h2>

                <div className="grid md:grid-cols-2 gap-5">

                  {
                    result.kpiMapping?.length > 0 ? (

                      result.kpiMapping.map((item, index) => (

                        <div
                          key={index}
                          className="bg-[#020617]/70 border border-white/10 rounded-2xl p-5"
                        >

                          <h3 className="text-xl font-bold text-blue-300 mb-3">
                            {item.kpi}
                          </h3>

                          <p className="text-gray-400">
                            {item.reason}
                          </p>

                        </div>
                      ))

                    ) : (

                      <p className="text-gray-400">
                        No KPI mapping detected.
                      </p>
                    )
                  }

                </div>

              </div>

              {/* GAPS */}

              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

                <h2 className="text-3xl font-bold mb-6">
                  Gap Analysis
                </h2>

                <div className="space-y-4">

                  {
                    result.gaps?.map((gap, index) => (

                      <div
                        key={index}
                        className="bg-red-500/5 border border-red-500/10 rounded-2xl p-5 text-red-200"
                      >
                        {gap}
                      </div>
                    ))
                  }

                </div>

              </div>

              {/* QUESTIONS */}

              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">

                <h2 className="text-3xl font-bold mb-6">
                  Suggested Follow-Up Questions
                </h2>

                <div className="space-y-4">

                  {
                    result.followUpQuestions?.map((question, index) => (

                      <div
                        key={index}
                        className="bg-[#020617]/70 border border-white/10 rounded-2xl p-5"
                      >

                        <p className="text-gray-200 leading-7">
                          {question}
                        </p>

                      </div>
                    ))
                  }

                </div>

              </div>

            </div>
          )
        }

      </div>

    </div>
  );
}

export default App;
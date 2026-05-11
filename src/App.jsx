import React from "react";

export default function PortfolioArchiveWebsite() {
  const [works, setWorks] = React.useState([
    {
      title: "城市纪录片剪辑",
      type: "视频剪辑",
      year: "2026",
      desc: "以城市夜景与人物采访为核心的纪实短片。",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    {
      title: "旅行Vlog栏目",
      type: "新媒体运营",
      year: "2025",
      desc: "包含脚本、拍摄、剪辑与账号运营。",
      video: "https://www.w3schools.com/html/movie.mp4",
    },
  ]);

  const [form, setForm] = React.useState({
    title: "",
    type: "",
    year: "",
    desc: "",
    video: "",
  });

  const handleUpload = () => {
    if (!form.title || !form.video) return;

    setWorks([form, ...works]);

    setForm({
      title: "",
      type: "",
      year: "",
      desc: "",
      video: "",
    });
  };

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div>
            <h1 className="text-5xl font-black tracking-tight">
              PORTFOLIO
            </h1>

            <p className="text-zinc-600 mt-2 text-lg">
              视频剪辑 / 新媒体 / 视觉创作作品归档平台
            </p>
          </div>

          <button className="px-5 py-3 rounded-2xl bg-black text-white font-medium shadow-lg">
            联系我
          </button>
        </header>

        {/* 后台上传 */}
        <section className="bg-white rounded-3xl shadow-xl p-8 mb-10">
          <h2 className="text-3xl font-bold mb-6">
            后台上传系统
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              placeholder="作品名称"
              className="px-5 py-4 rounded-2xl border border-zinc-200"
            />

            <input
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              placeholder="作品类型"
              className="px-5 py-4 rounded-2xl border border-zinc-200"
            />

            <input
              value={form.year}
              onChange={(e) =>
                setForm({ ...form, year: e.target.value })
              }
              placeholder="年份"
              className="px-5 py-4 rounded-2xl border border-zinc-200"
            />

            <input
              value={form.video}
              onChange={(e) =>
                setForm({ ...form, video: e.target.value })
              }
              placeholder="视频链接 MP4"
              className="px-5 py-4 rounded-2xl border border-zinc-200"
            />
          </div>

          <textarea
            value={form.desc}
            onChange={(e) =>
              setForm({ ...form, desc: e.target.value })
            }
            placeholder="作品介绍"
            className="w-full mt-5 px-5 py-4 rounded-2xl border border-zinc-200 min-h-[120px]"
          />

          <button
            onClick={handleUpload}
            className="mt-5 px-6 py-4 rounded-2xl bg-black text-white font-semibold"
          >
            上传作品
          </button>
        </section>

        {/* 作品展示 */}
        <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {works.map((work, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg"
            >
              <video
                className="w-full h-52 object-cover"
                controls
              >
                <source src={work.video} type="video/mp4" />
              </video>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold">
                    {work.title}
                  </h3>

                  <span className="text-sm bg-zinc-100 px-3 py-1 rounded-full">
                    {work.year}
                  </span>
                </div>

                <p className="text-zinc-500 mb-4">
                  {work.type}
                </p>

                <p className="text-zinc-600 leading-7">
                  {work.desc}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Footer */}
        <footer className="mt-14 text-center text-zinc-500 pb-6">
          © 2026 Personal Portfolio Website
        </footer>
      </div>
    </div>
  );
}
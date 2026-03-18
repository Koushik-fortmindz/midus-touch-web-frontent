import { Link } from 'react-router-dom'

const chips = ['UX Design', 'Graphic Designer', 'Python', 'Product Designer']

const avatars = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=96&q=80',
  'https://images.unsplash.com/photo-1542206395-9feb3edaa68d?auto=format&fit=crop&w=96&q=80',
  'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=96&q=80',
  'https://images.unsplash.com/photo-1543132220-8b2d6c3275fd?auto=format&fit=crop&w=96&q=80',
]

const photos = {
  bigLeft:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
  topSmall:
    'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=480&q=80',
  middle:
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80',
  rightSmall:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=420&q=80',
  bottomLeft:
    'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=480&q=80',
  bottomMain:
    'https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8?auto=format&fit=crop&w=900&q=80',
  bottomRight:
    'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=420&q=80',
}

function ImageTile({ className, src }: { className: string; src: string }) {
  return (
    <div className={`overflow-hidden rounded-[18px] ${className}`}>
      <img src={src} alt="" className="h-full w-full object-cover" />
    </div>
  )
}

export default function Landing() {
  return (
    <section className="grid gap-10 lg:grid-cols-[1.07fr_0.93fr]">
      <div className="pt-4">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#dcc89a] px-7 py-2 text-sm font-semibold text-[#c4940c]">
          <span className="text-[10px] tracking-tight">OOO</span>
          Midas Touch Operations
        </div>

        <h1 className="max-w-[12ch] text-[56px] font-black leading-[1.05] tracking-[-0.03em] text-black md:text-[74px]">
          Your Private Pipeline to Trained, Career-Ready Talent.
        </h1>

        <p className="mb-9 mt-6 max-w-[820px] text-[36px] text-[#0f1a2f] md:text-[38px]">
          Skip the Hiring Headaches-Get Pre-Vetted, Career-Ready Candidates Today!
        </p>

        <div className="mb-4 flex max-w-[870px] items-center rounded-[18px] bg-[#e6e6e6] p-2">
          <input
            type="text"
            placeholder="Search"
            className="h-16 w-full bg-transparent px-6 text-xl outline-none placeholder:text-[#7d818b]"
          />
          <button
            type="button"
            className="h-14 w-14 rounded-[13px] bg-[#d6ab2b] text-xl font-semibold text-white"
          >
            S
          </button>
        </div>

        <div className="mb-7 flex flex-wrap items-center gap-3">
          <span className="mr-1 text-3xl font-semibold text-black">Suggestions:</span>
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              className="rounded-full border border-[#d2d7e0] bg-transparent px-7 py-2 text-2xl font-medium text-[#111827]"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="mb-2 flex flex-wrap items-center gap-4">
          <div className="flex -space-x-3">
            {avatars.map((url, idx) => (
              <img
                key={`${url}-${idx}`}
                src={url}
                alt=""
                className="h-14 w-14 rounded-full border-2 border-[#efefef] object-cover"
              />
            ))}
          </div>
          <div>
            <div className="text-xl font-bold tracking-wide text-[#f0b818]">*****</div>
            <div className="text-3xl font-semibold text-[#0d172d]">
              Rated 5/5 by Students &amp; Companies nationwide
            </div>
          </div>
        </div>

        <div className="mt-10 flex gap-3 lg:hidden">
          <Link to="/login" className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white">
            Login
          </Link>
          <Link
            to="/signup"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900"
          >
            Signup
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-[1.75fr_1.15fr_0.75fr] gap-4 pt-3">
        <ImageTile className="row-span-2 h-[470px]" src={photos.bigLeft} />
        <ImageTile className="h-[142px]" src={photos.topSmall} />
        <div className="h-[142px] rounded-tr-[18px] rounded-bl-[70px] bg-[#b8dcc7]" />

        <ImageTile className="h-[290px]" src={photos.middle} />
        <div className="h-[290px] rounded-tl-[96px] rounded-tr-[96px] rounded-br-[18px] bg-[#313339]" />

        <div className="h-[116px] rounded-[18px] bg-[#6ea062]">
          <img src={photos.rightSmall} alt="" className="h-full w-full rounded-[18px] object-cover object-top" />
        </div>

        <div className="h-[142px] rounded-[18px]">
          <img src={photos.bottomLeft} alt="" className="h-full w-full rounded-[18px] object-cover object-top" />
        </div>
        <ImageTile className="row-span-2 h-[340px]" src={photos.bottomMain} />
        <div className="h-[142px] rounded-[18px]">
          <img src={photos.bottomRight} alt="" className="h-full w-full rounded-[18px] object-cover object-top" />
        </div>

        <div className="h-[180px] rounded-tl-[18px] rounded-tr-[18px] rounded-br-[18px] rounded-bl-[84px] bg-[#e3c3cb]" />
      </div>
    </section>
  )
}

import { RadioGroup } from "@ark-ui/react";

import { css } from "@/styled-system/css";

const Home = () => {
  return (
    <div>
      <Header />
      <main className={css({ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "6" })}>
        <SourcePanel />
        <FeedContents />
        <NotePanel />
      </main>
    </div>
  );
};

const FeedContents = () => (
  <section className={css({ spaceY: "4" })}>
    <header
      className={css({
        display: "flex",
        alignItems: "end",
        justifyContent: "space-between",
      })}
    >
      <h2 className={css({ textStyle: "heading.lg" })}>今日のフィード</h2>
      <p className={css({ textStyle: "meta", color: "GrayText" })}>last sync 12m ago・[N] new</p>
    </header>

    <main className={css({ spaceY: "4" })}>
      <RadioGroup.Root
        defaultValue={"unread"}
        value={"unread"}
        className={css({ gap: "4", display: "inline-flex" })}
      >
        <RadioGroup.Item
          value="unread"
          className={css({
            px: "4",
            py: "2",
            rounded: "sm",
            color: "fg.muted",
            _selected: {
              borderColor: "accent.emphasis",
              color: "fg",
            },
          })}
        >
          未読
        </RadioGroup.Item>
        <RadioGroup.Item
          value="all"
          className={css({
            px: "4",
            py: "2",
            rounded: "sm",
            color: "fg.muted",
            _selected: {
              borderColor: "accent.emphasis",
              color: "fg",
            },
          })}
        >
          すべて
        </RadioGroup.Item>
        <RadioGroup.Item
          value="hasMemo"
          className={css({
            px: "4",
            py: "2",
            rounded: "sm",
            color: "fg.muted",
            _selected: {
              borderColor: "accent.emphasis",
              color: "fg",
            },
          })}
        >
          メモあり
        </RadioGroup.Item>
      </RadioGroup.Root>

      <div>
        <article className={css({ display: "flex" })}>
          <div className={css({ flex: 1, spaceY: 3 })}>
            <div className={css({ textStyle: "meta", color: "fg.muted" })}>
              Next.js Blog&nbsp;・&nbsp;2時間前
            </div>
            <p className={css({ textStyle: "body" })}>Partical Prerendering の設計を読む</p>
            <p className={css({ color: "fg.subtle", textStyle: "body.sm" })}>
              静的シェルと動的コンテンツを1ルート内で共存させる仕組みと、Suspence 境界の置き方。
            </p>
            <div className={css({ display: "flex", gap: 2 })}>
              <span className={css({ textStyle: "meta", px: 2, py: 1, bg: "bg.surface" })}>
                #rsc
              </span>
              <span className={css({ textStyle: "meta", px: 2, py: 1, bg: "bg.surface" })}>
                #cache
              </span>
            </div>
          </div>
          <div className={css({ spaceX: 2 })}>
            <button type="button">編集</button>
            <button type="button" className={css({ color: "danger.fg" })}>
              削除
            </button>
          </div>
        </article>
      </div>
    </main>
  </section>
);

const NotePanel = () => (
  <div className={css({ spaceY: "4" })}>
    <div className={css({ color: "GrayText", textStyle: "label" })}>RECENT NOTES</div>

    <div
      className={css({ p: "3", borderWidth: "1px", borderColor: "border", textStyle: "body.sm" })}
    >
      <div className={css({ bg: "bg.surface", textStyle: "heading.sm", fontSize: "base" })}>
        title
      </div>
      NOTE
    </div>
  </div>
);

const SourcePanel = () => (
  <aside
    className={css({
      maxW: "250px",
      px: "4",
      display: "grid",
      gridTemplateColumns: "auto",
      gap: "6",
    })}
  >
    <div className={css({ spaceY: "4" })}>
      <div className={css({ color: "GrayText", textStyle: "label" })}>SOURCE</div>
      <ul>
        <li className={css({ px: 3, py: 2 })}>すべて</li>
        <li className={css({ px: 3, py: 2, color: "GrayText" })}>Next.js Blog</li>
        <li className={css({ px: 3, py: 2, color: "GrayText" })}>Zenn</li>
        <li className={css({ px: 3, py: 2, color: "GrayText" })}>Hacker News</li>
      </ul>
    </div>

    <div className={css({ spaceY: "4" })}>
      <div className={css({ color: "GrayText", textStyle: "label" })}>TAGS</div>
      <div
        className={css({
          display: "flex",
          flexWrap: "wrap",
          gap: "4",
          px: "2",
          "& > span": {
            textStyle: "meta",
          },
        })}
      >
        <span>#rsc</span>
        <span>#cache</span>
        <span>#rust</span>
        <span>#db</span>
        <span>#あとで読む</span>
      </div>
    </div>
  </aside>
);

const Header = () => (
  <header
    className={css({
      px: "8",
      display: "flex",
      alignItems: "center",
      gap: "6",
      py: "4",
      borderBottom: "1px solid ${colors.border}",
    })}
  >
    <h1>readpile</h1>
    <input
      type="text"
      placeholder="記事・メモを検索"
      className={css({
        flex: "1",
        border: "1px solid ${colors.border}",
        px: "3.5",
        rounded: "sm",
        h: "10",
      })}
    />
    <nav>
      <ul
        className={css({
          display: "flex",
          gap: "2",
          "&> li": {
            py: "3",
            _current: { borderBottom: "2px solid", borderColor: "amber.700" },
          },
        })}
      >
        <li aria-current>フィード</li>
        <li>マイノート</li>
        <li>ソース</li>
      </ul>
    </nav>
    <div
      className={css({
        rounded: "full",
        bg: "white",
        w: "8",
        h: "8",
        color: "black",
        display: "grid",
        placeItems: "center",
      })}
    >
      <div>K</div>
    </div>
  </header>
);

export default Home;

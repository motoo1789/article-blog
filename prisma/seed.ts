import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 シードデータを投入しています...");

  // Users (Authors)
  const user1 = await prisma.user.upsert({
    where: { githubId: "motoo-dev" },
    update: {},
    create: {
      githubId: "motoo-dev",
      name: "Motoo",
      email: "motoo@example.com",
    },
  });

  const user2 = await prisma.user.upsert({
    where: { githubId: "tech-writer" },
    update: {},
    create: {
      githubId: "tech-writer",
      name: "Tech Writer",
      email: "writer@example.com",
    },
  });

  // Icons
  const iconTS = await prisma.icon.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "TypeScript",
      url: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75q.918 0 1.627.111a6.4 6.4 0 0 1 1.306.34v2.458a4 4 0 0 0-.643-.361a5 5 0 0 0-.717-.26a5.5 5.5 0 0 0-1.426-.2q-.45 0-.819.086a2.1 2.1 0 0 0-.623.242q-.254.156-.393.374a.9.9 0 0 0-.14.49q0 .294.156.529q.156.234.443.444c.287.21.423.276.696.41q.41.203.926.416q.705.296 1.266.628q.561.333.963.753q.402.418.614.957q.213.538.214 1.253q0 .986-.373 1.656a3 3 0 0 1-1.012 1.085a4.4 4.4 0 0 1-1.487.596q-.85.18-1.79.18a10 10 0 0 1-1.84-.164a5.5 5.5 0 0 1-1.512-.493v-2.63a5.03 5.03 0 0 0 3.237 1.2q.5 0 .872-.09q.373-.09.623-.25q.249-.162.373-.38a1.02 1.02 0 0 0-.074-1.089a2.1 2.1 0 0 0-.537-.5a5.6 5.6 0 0 0-.807-.444a28 28 0 0 0-1.007-.436q-1.377-.575-2.053-1.405t-.676-2.005q0-.92.369-1.582q.368-.662 1.004-1.089a4.5 4.5 0 0 1 1.47-.629a7.5 7.5 0 0 1 1.77-.201m-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z",
    },
  });

  const iconReact = await prisma.icon.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: "React",
      url: "M18.665 21.978A11.94 11.94 0 0 1 12 24C5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251zm-3.332-8.533l1.6 2.061V7.2h-1.6z",
    },
  });

  const iconNext = await prisma.icon.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: "Next.js",
      url: "M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.584.3802 8.3666.1082 10.255c-.394 2.7435.6669 5.5034 2.9748 7.6332 3.8454 3.7825 10.0689 3.7825 13.9143 0 2.3079-2.1298 3.3688-4.8897 2.9748-7.6332-.2734-1.9153-1.0022-3.7305-2.1313-5.3113C15.8945 2.1993 13.6517.3603 11.5725 0z",
    },
  });

  const iconJavaScript = await prisma.icon.upsert({
    where: { id: 4 },
    update: {},
    create: {
      name: "JavaScript",
      url: "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
    },
  });

  // Tags
  const tagTS = await prisma.tag.upsert({
    where: { name: "TypeScript" },
    update: {},
    create: {
      name: "TypeScript",
      color: "#007ACC",
    },
  });

  const tagReact = await prisma.tag.upsert({
    where: { name: "React" },
    update: {},
    create: {
      name: "React",
      color: "#61DAFB",
    },
  });

  const tagNext = await prisma.tag.upsert({
    where: { name: "Next.js" },
    update: {},
    create: {
      name: "Next.js",
      color: "#000000",
    },
  });

  const tagJS = await prisma.tag.upsert({
    where: { name: "JavaScript" },
    update: {},
    create: {
      name: "JavaScript",
      color: "#F7DF1E",
    },
  });

  const tagWebDev = await prisma.tag.upsert({
    where: { name: "Web開発" },
    update: {},
    create: {
      name: "Web開発",
      color: "#FF6B6B",
    },
  });

  const tagTutorial = await prisma.tag.upsert({
    where: { name: "チュートリアル" },
    update: {},
    create: {
      name: "チュートリアル",
      color: "#4ECDC4",
    },
  });

  // Articles
  const article1 = await prisma.article.create({
    data: {
      title: "TypeScriptの基礎を学ぼう",
      body: `TypeScriptは、Microsoftによって開発されたJavaScriptのスーパーセットです。静的型付けを提供することで、開発者がより安全で保守性の高いコードを書けるようになります。

## なぜTypeScriptを使うのか？

1. **型安全性**: コンパイル時にエラーを検出
2. **IntelliSense**: IDEでの強力な補完機能
3. **リファクタリング**: 安全なコード変更
4. **チームでの開発**: 型による意図の明確化

## 基本的な型定義

\`\`\`typescript
// プリミティブ型
const name: string = "太郎";
const age: number = 25;
const isActive: boolean = true;

// 配列
const numbers: number[] = [1, 2, 3, 4, 5];

// オブジェクト
interface User {
  id: number;
  name: string;
  email: string;
}
\`\`\`

TypeScriptをマスターして、より良いWebアプリケーションを作りましょう！`,
      authorId: user1.id,
      iconId: iconTS.id,
      published: true,
      publishedAt: new Date("2024-01-15T10:00:00Z"),
      tags: {
        connect: [
          { id: tagTS.id },
          { id: tagWebDev.id },
          { id: tagTutorial.id },
        ],
      },
    },
  });

  const article2 = await prisma.article.create({
    data: {
      title: "React Hooksの完全ガイド",
      body: `React Hooksは、React 16.8で導入された革命的な機能です。関数コンポーネントでステート管理や副作用処理を行えるようになりました。

## 基本的なHooks

### useState
コンポーネントのステートを管理します。

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>カウント: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        増加
      </button>
    </div>
  );
}
\`\`\`

### useEffect
副作用処理（API呼び出し、タイマー、DOM操作など）を行います。

\`\`\`jsx
import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);

  return user ? <div>{user.name}</div> : <div>読み込み中...</div>;
}
\`\`\`

Hooksを使って、よりシンプルで再利用可能なコンポーネントを作成しましょう！`,
      authorId: user2.id,
      iconId: iconReact.id,
      published: true,
      publishedAt: new Date("2024-01-20T14:30:00Z"),
      tags: {
        connect: [
          { id: tagReact.id },
          { id: tagJS.id },
          { id: tagTutorial.id },
        ],
      },
    },
  });

  const article3 = await prisma.article.create({
    data: {
      title: "Next.js 14 App Routerの新機能詳解",
      body: `Next.js 14のApp Routerは、従来のPages Routerに代わる新しいルーティングシステムです。React Server Componentsをベースとした革新的なアーキテクチャを提供します。

## App Routerの主な特徴

### 1. ファイルベースルーティング
\`app\`ディレクトリ内でファイル構造がそのままルートになります。

\`\`\`
app/
  layout.tsx          # ルートレイアウト
  page.tsx           # ホームページ
  about/
    page.tsx         # /about
  blog/
    [slug]/
      page.tsx       # /blog/[slug]
\`\`\`

### 2. Server Components
デフォルトでServer Componentsとして実行され、パフォーマンスが向上します。

\`\`\`tsx
// app/posts/page.tsx
async function PostsPage() {
  const posts = await fetch('https://api.example.com/posts');
  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
        </article>
      ))}
    </div>
  );
}
\`\`\`

### 3. レイアウトシステム
ネストしたレイアウトで柔軟なUI構造を構築できます。

App Routerでモダンなフルスタックアプリケーションを構築しましょう！`,
      authorId: user1.id,
      iconId: iconNext.id,
      published: false,
      publishedAt: new Date("2024-01-25T09:15:00Z"),
      tags: {
        connect: [
          { id: tagNext.id },
          { id: tagReact.id },
          { id: tagWebDev.id },
        ],
      },
    },
  });

  const article4 = await prisma.article.create({
    data: {
      title: "モダンJavaScriptの必須テクニック",
      body: `ES6以降のJavaScriptには、開発効率を大幅に向上させる多くの新機能が追加されています。現代のWeb開発で必須となるテクニックを紹介します。

## 分割代入（Destructuring）

配列やオブジェクトから値を抽出する便利な構文です。

\`\`\`javascript
// オブジェクトの分割代入
const user = { name: '太郎', age: 25, city: '東京' };
const { name, age } = user;

// 配列の分割代入
const colors = ['red', 'green', 'blue'];
const [primary, secondary] = colors;

// 関数の引数でも使用可能
function greet({ name, age }) {
  return \`こんにちは、\${name}さん（\${age}歳）\`;
}
\`\`\`

## アロー関数
より簡潔な関数記法で、\`this\`のバインディングも異なります。

\`\`\`javascript
// 従来の関数
const add = function(a, b) {
  return a + b;
};

// アロー関数
const add = (a, b) => a + b;

// 配列のメソッドと組み合わせて便利
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
\`\`\`

## async/await
Promiseをより読みやすく書けるようになります。

\`\`\`javascript
// Promise版
function fetchUserData() {
  return fetch('/api/user')
    .then(response => response.json())
    .then(data => {
      console.log(data);
      return data;
    })
    .catch(error => {
      console.error('エラー:', error);
    });
}

// async/await版
async function fetchUserData() {
  try {
    const response = await fetch('/api/user');
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('エラー:', error);
  }
}
\`\`\`

これらのテクニックをマスターして、より効率的なJavaScriptコードを書きましょう！`,
      authorId: user2.id,
      iconId: iconJavaScript.id,
      published: true,
      publishedAt: new Date("2024-01-18T16:45:00Z"),
      tags: {
        connect: [
          { id: tagJS.id },
          { id: tagWebDev.id },
          { id: tagTutorial.id },
        ],
      },
    },
  });

  console.log(`✅ シードデータの投入が完了しました！`);
  console.log(`👤 ユーザー: ${user1.name}, ${user2.name}`);
  console.log(
    `🎨 アイコン: ${iconTS.name}, ${iconReact.name}, ${iconNext.name}, ${iconJavaScript.name}`,
  );
  console.log(
    `🏷️ タグ: ${tagTS.name}, ${tagReact.name}, ${tagNext.name}, ${tagJS.name}, ${tagWebDev.name}, ${tagTutorial.name}`,
  );
  console.log(
    `📝 記事: ${article1.title}, ${article2.title}, ${article3.title}, ${article4.title}`,
  );
  console.log(`📊 公開記事: 3件, 下書き: 1件`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

---
title: "The cost of learning a framework before the language"
date: 2026-12-16
description: "Starting with a framework gets something on screen fast. Here is what it costs when the language underneath is still a mystery."
tags: [javascript, learning, react]
draft: false
---

It is tempting to start with a framework. Follow a React or Next.js tutorial and by evening you have something on the screen that looks like a real product. That feeling is valuable. The trouble starts the first time something behaves differently from the tutorial.

## You can copy, but you cannot change

A tutorial shows one path. Real work leaves that path quickly: a new field, a different API response, a filter nobody mentioned. If you know the framework's patterns but not the language, you are left searching for a snippet that happens to match.

## Every bug looks like a framework bug

Look at this React click handler:

```js
function addThree() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

It adds one, not three. It is easy to blame React, but the explanation is partly plain JavaScript: `count` is a value captured by the function, and calling `setCount` does not change it. All three lines work from the same number. Once you understand that, the fix makes sense:

```js
setCount((c) => c + 1);
```

## The line between the two gets blurry

`map`, destructuring, spread, promises and `async`/`await` are JavaScript. Components and hooks are React. Learn them all at once and you may not know which is which, so you do not know where to look for help.

## Your knowledge does not travel well

Frameworks change. Recommended patterns get replaced and new tools arrive. Functions, data structures, scope and asynchronous code stay useful through all of it, and many of those ideas carry over to other languages too.

## You build on decisions you cannot judge

Frameworks make choices for you. That is their job. But without the basics it is hard to tell when a choice suits your problem, when it does not, and what an added library is really doing.

## The case for starting with a framework

It is not all bad. Seeing a working app early keeps people motivated, and a real project gives the fundamentals somewhere to land. The problem is not touching a framework early. It is staying there and never going underneath.

## A better order

1. Learn values, types, functions, scope, arrays and objects.
2. Learn how asynchronous code works.
3. Build something small without a framework, such as a to-do list that saves its data.
4. Then pick up a framework, and notice which problems it solves for you.

If you already started with a framework, you do not need to start over. Each time something surprises you, ask one question: is this the framework, or the language? Then go and read about that one thing.

The goal is not to memorise a language before building anything. It is to understand enough that the framework is a tool you use, not a box you hope keeps working.

import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-design-twitter",
  story: "A tiny social network: people post, follow each other, and see the newest posts first.",
  task: [
    "Implement `Twitter()` with these methods:",
    "`post_tweet(user_id, tweet_id)` posts a new tweet. `get_news_feed(user_id)` returns the ids of the **10 most recent** tweets posted by the user or anyone they follow, newest first. `follow(follower_id, followee_id)` and `unfollow(follower_id, followee_id)` change who follows whom (following yourself or unfollowing someone you don't follow does nothing).",
  ],
  examples: [
    { input: "user 1 posts 5, follows 2, 2 posts 6, then 1 unfollows 2", output: "[None, None, [5], None, None, [6, 5], None, [5]]", why: "The feeds are [5], then [6, 5], then [5] again." },
    { input: "user 2 follows nobody", output: "[None, None, None, []]", why: "User 2's feed is empty." },
    { input: "user 3 follows themself and 4", output: "[None, None, None, []]", why: "No tweets yet." },
  ],
  constraints: ["up to 3 · 10⁴ calls", "tweet ids are unique"],
  starter: `class Twitter:
    # A tiny Twitter: posts, follows and a 10-tweet news feed.
    def __init__(self):
        pass

    def post_tweet(self, user_id: int, tweet_id: int) -> None:
        pass

    def get_news_feed(self, user_id: int) -> list[int]:
        pass

    def follow(self, follower_id: int, followee_id: int) -> None:
        pass

    def unfollow(self, follower_id: int, followee_id: int) -> None:
        pass
`,
  judge: {
    mode: "ops",
    cls: "Twitter",
    complexity: "O(F log F) per feed",
    reference: `class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = defaultdict(list)  # user -> [(time, tweet_id), ...] oldest first
        self.following = defaultdict(set)

    def post_tweet(self, user_id: int, tweet_id: int) -> None:
        self.time += 1
        self.tweets[user_id].append((self.time, tweet_id))

    def get_news_feed(self, user_id: int) -> list[int]:
        users = self.following[user_id] | {user_id}
        # each user's last 10 tweets are enough; a heap merges them newest first
        candidates = []
        for u in users:
            candidates.extend(self.tweets[u][-10:])
        return [tid for _, tid in heapq.nlargest(10, candidates)]

    def follow(self, follower_id: int, followee_id: int) -> None:
        if follower_id != followee_id:
            self.following[follower_id].add(followee_id)

    def unfollow(self, follower_id: int, followee_id: int) -> None:
        self.following[follower_id].discard(followee_id)
`,
    tests: [
      { args: "[\"Twitter\", \"post_tweet\", \"get_news_feed\", \"follow\", \"post_tweet\", \"get_news_feed\", \"unfollow\", \"get_news_feed\"], [[], [1, 5], [1], [1, 2], [2, 6], [1], [1, 2], [1]]", visible: true, note: "example 1" },
      { args: "[\"Twitter\", \"post_tweet\", \"post_tweet\", \"get_news_feed\"], [[], [1, 10], [1, 20], [2]]", visible: true, note: "example 2" },
      { args: "[\"Twitter\", \"follow\", \"follow\", \"get_news_feed\"], [[], [3, 3], [3, 4], [3]]", visible: true, note: "example 3" },
      { args: "[\"Twitter\"] + [\"post_tweet\"] * 12 + [\"get_news_feed\"], [[]] + [[1, i] for i in range(12)] + [[1]]", note: "only the newest 10" },
      { args: "[\"Twitter\", \"unfollow\", \"post_tweet\", \"get_news_feed\"], [[], [1, 2], [1, 7], [1]]", note: "unfollowing someone not followed" },
      { args: "[\"Twitter\", \"follow\", \"follow\", \"post_tweet\", \"post_tweet\", \"post_tweet\", \"get_news_feed\"], [[], [1, 2], [1, 2], [2, 1], [3, 2], [1, 3], [1]]", note: "following twice" },
      { args: "[\"Twitter\", \"post_tweet\", \"follow\", \"post_tweet\", \"unfollow\", \"get_news_feed\"], [[], [2, 4], [1, 2], [1, 9], [1, 2], [1]]", note: "old tweets vanish after unfollow" },
      { args: "[\"Twitter\", \"post_tweet\", \"post_tweet\", \"post_tweet\", \"follow\", \"get_news_feed\"], [[], [5, 50], [6, 60], [5, 51], [6, 5], [6]]", note: "feeds mix two users by time" },
      { gen: "ops = ['Twitter']\nparams = [[]]\nfor i in range(3 * 10**4 - 1):\n    r = random.random()\n    u = random.randint(1, 500)\n    if r < 0.5:\n        ops.append('post_tweet'); params.append([u, i])\n    elif r < 0.7:\n        ops.append('follow'); params.append([u, random.randint(1, 500)])\n    elif r < 0.75:\n        ops.append('unfollow'); params.append([u, random.randint(1, 500)])\n    else:\n        ops.append('get_news_feed'); params.append([u])\nargs = (ops, params)", large: true, note: "30,000 random calls" },
      { gen: "ops = ['Twitter', 'follow']\nparams = [[], [1, 2]]\nfor i in range(5):\n    ops.append('post_tweet'); params.append([2, i])\nfor i in range(5, 20005):\n    ops.append('post_tweet'); params.append([random.randint(3, 500), i])\nfor _ in range(10000):\n    ops.append('get_news_feed'); params.append([1])\nargs = (ops, params)", large: true, note: "20,000 newer tweets by strangers, then 10,000 feeds" },
    ],
  },
  hints: [
    "What do you need to remember per user? And how do you combine several users' tweets by time?",
    "Give each tweet a global time stamp. Store each user's tweets in a list and each user's followees in a set. For a feed, only the last 10 tweets of each followed user can matter; merge those with a heap (`heapq.nlargest(10, …)`) by time.",
    "post: time += 1; tweets[u].append((time, id))\nfeed: candidates = last 10 tweets of u and each followee\n      return the ids of nlargest(10, candidates)\nfollow / unfollow: add to / remove from a set",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep one global list of every tweet. For a feed, scan it from newest to oldest and keep tweets by the user or their followees."],
      code: `class Twitter:
    def __init__(self):
        self.all = []  # (user, tweet_id), oldest first
        self.following = defaultdict(set)

    def post_tweet(self, user_id: int, tweet_id: int) -> None:
        self.all.append((user_id, tweet_id))

    def get_news_feed(self, user_id: int) -> list[int]:
        users = self.following[user_id] | {user_id}
        feed = []
        for u, tid in reversed(self.all):
            if u in users:
                feed.append(tid)
                if len(feed) == 10:
                    break
        return feed

    def follow(self, follower_id: int, followee_id: int) -> None:
        if follower_id != followee_id:
            self.following[follower_id].add(followee_id)

    def unfollow(self, follower_id: int, followee_id: int) -> None:
        self.following[follower_id].discard(followee_id)
`,
      time: "O(total tweets) per feed",
      space: "O(total tweets)",
      why: "A user who follows nobody active makes every feed scan the whole history.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Per-user lists + heap merge.** Each followed user contributes at most 10 candidates; `nlargest` picks the newest 10."],
      code: `class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = defaultdict(list)  # user -> [(time, tweet_id), ...] oldest first
        self.following = defaultdict(set)

    def post_tweet(self, user_id: int, tweet_id: int) -> None:
        self.time += 1
        self.tweets[user_id].append((self.time, tweet_id))

    def get_news_feed(self, user_id: int) -> list[int]:
        users = self.following[user_id] | {user_id}
        # each user's last 10 tweets are enough; a heap merges them newest first
        candidates = []
        for u in users:
            candidates.extend(self.tweets[u][-10:])
        return [tid for _, tid in heapq.nlargest(10, candidates)]

    def follow(self, follower_id: int, followee_id: int) -> None:
        if follower_id != followee_id:
            self.following[follower_id].add(followee_id)

    def unfollow(self, follower_id: int, followee_id: int) -> None:
        self.following[follower_id].discard(followee_id)
`,
      time: "O(F log 10) per feed (F = users followed)",
      space: "O(total tweets)",
      why: "The same 'merge k sorted lists' idea, stopped after 10 items.",
    },
  ],
  vizInput: "[\"Twitter\", \"post_tweet\", \"get_news_feed\", \"follow\", \"post_tweet\", \"get_news_feed\", \"unfollow\", \"get_news_feed\"], [[], [1, 5], [1], [1, 2], [2, 6], [1], [1, 2], [1]]",
};

export default content;

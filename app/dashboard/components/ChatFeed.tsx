import { getRecentChat } from "@/lib/chat"
import { ChatFeedClient } from "./ChatFeedClient"

export async function ChatFeed() {
    const feed = await getRecentChat()
    return <ChatFeedClient initialFeed={feed} />
}

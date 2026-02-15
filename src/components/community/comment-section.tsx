"use client";

import { useState, useEffect } from "react";
import { Send } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface Comment {
    id: string;
    content: string;
    createdAt: string;
    user: {
        id: string;
        role: string;
        jobSeekerProfile: { fullName: string; photoUrl: string | null } | null;
        employerProfile: { organizationName: string; logoUrl: string | null } | null;
    };
}

interface CommentSectionProps {
    postId: string;
    commentCount: number;
}

function getAuthorName(user: Comment["user"]): string {
    if (user.jobSeekerProfile) return user.jobSeekerProfile.fullName;
    if (user.employerProfile) return user.employerProfile.organizationName;
    return "Admin";
}

function getAuthorAvatar(user: Comment["user"]): string | null {
    if (user.jobSeekerProfile) return user.jobSeekerProfile.photoUrl;
    if (user.employerProfile) return user.employerProfile.logoUrl;
    return null;
}

export function CommentSection({ postId, commentCount }: CommentSectionProps) {
    const { user } = useAuth();
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(false);
    const [newComment, setNewComment] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        if (expanded) fetchComments();
    }, [expanded, postId]);

    async function fetchComments() {
        setLoading(true);
        try {
            const res = await fetch(`/api/community/posts/${postId}/comments`);
            if (res.ok) {
                const data = await res.json();
                setComments(data.comments);
            }
        } catch (error) {
            console.error("Failed to fetch comments:", error);
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!newComment.trim() || submitting) return;

        setSubmitting(true);
        try {
            const res = await fetch(`/api/community/posts/${postId}/comments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content: newComment }),
            });

            if (res.ok) {
                const data = await res.json();
                setComments((prev) => [...prev, data.comment]);
                setNewComment("");
            }
        } catch (error) {
            console.error("Failed to add comment:", error);
        } finally {
            setSubmitting(false);
        }
    }

    const formatTime = (dateStr: string) => {
        const diff = Date.now() - new Date(dateStr).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 1) return "just now";
        if (mins < 60) return `${mins}m ago`;
        const hours = Math.floor(mins / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    };

    return (
        <div className="border-t border-gray-100">
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
                {expanded ? "Hide comments" : `View ${commentCount} comment${commentCount !== 1 ? "s" : ""}`}
            </button>

            {expanded && (
                <div className="px-4 pb-4">
                    {loading ? (
                        <div className="py-4 text-center text-sm text-gray-400">Loading comments...</div>
                    ) : comments.length === 0 ? (
                        <div className="py-4 text-center text-sm text-gray-400">No comments yet</div>
                    ) : (
                        <div className="space-y-3 mb-4">
                            {comments.map((comment) => (
                                <div key={comment.id} className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600 flex-shrink-0">
                                        {getAuthorAvatar(comment.user) ? (
                                            <img src={getAuthorAvatar(comment.user)!} alt="" className="w-8 h-8 rounded-full object-cover" />
                                        ) : (
                                            getAuthorName(comment.user).charAt(0)
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="bg-gray-50 rounded-lg px-3 py-2">
                                            <p className="text-xs font-medium text-gray-900">{getAuthorName(comment.user)}</p>
                                            <p className="text-sm text-gray-700">{comment.content}</p>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1">{formatTime(comment.createdAt)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {user && (
                        <form onSubmit={handleSubmit} className="flex gap-2">
                            <input
                                type="text"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Write a comment..."
                                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                            />
                            <button
                                type="submit"
                                disabled={submitting || !newComment.trim()}
                                className="p-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    )}
                </div>
            )}
        </div>
    );
}

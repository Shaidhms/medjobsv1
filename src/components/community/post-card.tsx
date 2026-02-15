"use client";

import { useState } from "react";
import { Heart, MessageCircle, Trash2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { CommentSection } from "./comment-section";
import { CATEGORIES } from "@/lib/constants";

interface Post {
    id: string;
    content: string;
    imageUrls: string[];
    category: string;
    likesCount: number;
    hasLiked: boolean;
    createdAt: string;
    author: {
        id: string;
        email: string;
        role: string;
        jobSeekerProfile: { fullName: string; photoUrl: string | null; category: string; qualification: string } | null;
        employerProfile: { organizationName: string; logoUrl: string | null } | null;
    };
    _count: { comments: number; likes: number };
}

interface PostCardProps {
    post: Post;
    onDelete?: (postId: string) => void;
}

const categoryLabel = (value: string) =>
    CATEGORIES.find((c) => c.value === value)?.label || value;

export function PostCard({ post, onDelete }: PostCardProps) {
    const { user } = useAuth();
    const [liked, setLiked] = useState(post.hasLiked);
    const [likesCount, setLikesCount] = useState(post.likesCount);
    const [liking, setLiking] = useState(false);

    const authorName = post.author.jobSeekerProfile
        ? post.author.jobSeekerProfile.fullName
        : post.author.employerProfile
            ? post.author.employerProfile.organizationName
            : "Admin";

    const authorAvatar = post.author.jobSeekerProfile?.photoUrl
        || post.author.employerProfile?.logoUrl
        || null;

    const authorSubtitle = post.author.jobSeekerProfile
        ? `${post.author.jobSeekerProfile.qualification} · ${categoryLabel(post.author.jobSeekerProfile.category)}`
        : post.author.employerProfile
            ? "Employer"
            : "Platform Admin";

    const isOwn = user?.id === post.author.id;
    const isAdmin = user?.role === "ADMIN";

    const formatTime = (dateStr: string) => {
        const diff = Date.now() - new Date(dateStr).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 1) return "just now";
        if (mins < 60) return `${mins}m ago`;
        const hours = Math.floor(mins / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        if (days < 7) return `${days}d ago`;
        return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    };

    async function handleLike() {
        if (!user || liking) return;
        setLiking(true);

        // Optimistic update
        setLiked(!liked);
        setLikesCount((prev) => (liked ? prev - 1 : prev + 1));

        try {
            const res = await fetch(`/api/community/posts/${post.id}/like`, { method: "POST" });
            if (!res.ok) {
                // Revert on failure
                setLiked(liked);
                setLikesCount(likesCount);
            }
        } catch {
            setLiked(liked);
            setLikesCount(likesCount);
        } finally {
            setLiking(false);
        }
    }

    async function handleDelete() {
        if (!confirm("Delete this post?")) return;
        try {
            const res = await fetch(`/api/community/posts/${post.id}`, { method: "DELETE" });
            if (res.ok) {
                onDelete?.(post.id);
            }
        } catch (error) {
            console.error("Failed to delete post:", error);
        }
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="flex items-start justify-between p-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
                        {authorAvatar ? (
                            <img src={authorAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                            authorName.charAt(0)
                        )}
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-900">{authorName}</p>
                        <p className="text-xs text-gray-500">{authorSubtitle} · {formatTime(post.createdAt)}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-teal-50 text-teal-700 rounded text-xs font-medium">
                        {categoryLabel(post.category)}
                    </span>
                    {(isOwn || isAdmin) && (
                        <button onClick={handleDelete} className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="px-4 pb-3">
                <p className="text-sm text-gray-800 whitespace-pre-wrap">{post.content}</p>
            </div>

            {/* Images */}
            {post.imageUrls.length > 0 && (
                <div className={`grid gap-1 ${post.imageUrls.length === 1 ? "" : "grid-cols-2"}`}>
                    {post.imageUrls.map((url, i) => (
                        <img
                            key={i}
                            src={url}
                            alt=""
                            className="w-full object-cover max-h-96"
                        />
                    ))}
                </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-6 px-4 py-3 border-t border-gray-100">
                <button
                    onClick={handleLike}
                    disabled={!user}
                    className={`flex items-center gap-1.5 text-sm transition-colors ${
                        liked ? "text-red-500" : "text-gray-500 hover:text-red-500"
                    } disabled:opacity-50`}
                >
                    <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
                    <span>{likesCount}</span>
                </button>
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                    <MessageCircle className="w-5 h-5" />
                    <span>{post._count.comments}</span>
                </div>
            </div>

            {/* Comments */}
            <CommentSection postId={post.id} commentCount={post._count.comments} />
        </div>
    );
}

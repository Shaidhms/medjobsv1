"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryFilter } from "@/components/community/category-filter";
import { PostCard } from "@/components/community/post-card";
import { CreatePostModal } from "@/components/community/create-post-modal";
import { CommunityProfile } from "@/components/community/community-profile";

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

export default function CommunityPage() {
    const { user } = useAuth();
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState("");
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const fetchPosts = useCallback(async (pageNum = 1, reset = false) => {
        if (pageNum === 1) setLoading(true);
        try {
            const params = new URLSearchParams({ page: String(pageNum), limit: "10" });
            if (category) params.set("category", category);
            const res = await fetch(`/api/community/posts?${params}`);
            if (res.ok) {
                const data = await res.json();
                if (reset || pageNum === 1) {
                    setPosts(data.posts);
                } else {
                    setPosts((prev) => [...prev, ...data.posts]);
                }
                setHasMore(pageNum < data.pagination.totalPages);
                setPage(pageNum);
            }
        } catch (error) {
            console.error("Failed to fetch posts:", error);
        } finally {
            setLoading(false);
        }
    }, [category]);

    useEffect(() => {
        fetchPosts(1, true);
    }, [fetchPosts]);

    const handleCategoryChange = (cat: string) => {
        setCategory(cat);
        setPage(1);
    };

    const handleDeletePost = (postId: string) => {
        setPosts((prev) => prev.filter((p) => p.id !== postId));
    };

    const handleLoadMore = () => {
        fetchPosts(page + 1);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                {/* Header */}
                <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-8 mb-8 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">Community</h1>
                                <p className="text-teal-100 mt-1">Connect with healthcare professionals</p>
                            </div>
                        </div>
                        {user && (
                            <Button
                                onClick={() => setShowCreateModal(true)}
                                className="bg-white text-teal-600 hover:bg-teal-50 font-semibold"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                New Post
                            </Button>
                        )}
                    </div>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                    <CategoryFilter selected={category} onChange={handleCategoryChange} />
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Feed */}
                    <div className="lg:col-span-2 space-y-6">
                        {loading ? (
                            <div className="space-y-6">
                                {Array.from({ length: 3 }).map((_, i) => (
                                    <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-10 h-10 bg-gray-200 rounded-full" />
                                            <div>
                                                <div className="h-4 bg-gray-200 rounded w-32 mb-1" />
                                                <div className="h-3 bg-gray-200 rounded w-24" />
                                            </div>
                                        </div>
                                        <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                                    </div>
                                ))}
                            </div>
                        ) : posts.length === 0 ? (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                                <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-500 mb-2">No posts yet</p>
                                {user && (
                                    <Button
                                        onClick={() => setShowCreateModal(true)}
                                        className="bg-teal-600 hover:bg-teal-700"
                                    >
                                        Be the first to post
                                    </Button>
                                )}
                            </div>
                        ) : (
                            <>
                                {posts.map((post) => (
                                    <PostCard key={post.id} post={post} onDelete={handleDeletePost} />
                                ))}
                                {hasMore && (
                                    <div className="text-center">
                                        <Button variant="outline" onClick={handleLoadMore}>
                                            Load More
                                        </Button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <CommunityProfile />

                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-sm font-semibold text-gray-900 mb-3">Community Guidelines</h3>
                            <ul className="text-sm text-gray-600 space-y-2">
                                <li>Be respectful and professional</li>
                                <li>Share knowledge and experiences</li>
                                <li>No spam or self-promotion</li>
                                <li>Protect patient privacy</li>
                                <li>Report inappropriate content</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Create Post Modal */}
            <CreatePostModal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                onCreated={() => fetchPosts(1, true)}
            />
        </div>
    );
}

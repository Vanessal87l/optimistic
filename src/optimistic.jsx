import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export default function Optimistic() {
    const queryClient = useQueryClient();

    const { data = [] } = useQuery({
        queryKey: ["items"],
        queryFn: () => [{ id: 24, liked: false }],
    });

    const like = useMutation({
        mutationFn: () => new Promise((res) => setTimeout(res, 500)),

        onMutate: () => {
            queryClient.setQueryData(["items"], (old = []) =>
                old.map(item => ({ ...item, liked: !item.liked }))
            );
        },
    });

    const firstItem = data[0];
    if (!firstItem) return <div>Loading...</div>;

    return (
        <div>
            <button onClick={() => like.mutate()}>
                {firstItem.liked ? "unliked" : "liked"}
            </button>
        </div>
    );
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Message } from '../backend';

export function useMessageWall() {
  const { actor, isFetching: isActorFetching } = useActor();
  const queryClient = useQueryClient();

  const messagesQuery = useQuery<Message[]>({
    queryKey: ['messages'],
    queryFn: async () => {
      if (!actor) return [];
      const messages = await actor.getMessages();
      // Sort by timestamp descending (newest first)
      return messages.sort((a, b) => Number(b.timestamp - a.timestamp));
    },
    enabled: !!actor && !isActorFetching,
  });

  const maxLengthQuery = useQuery<bigint>({
    queryKey: ['maxLength'],
    queryFn: async () => {
      if (!actor) return BigInt(280);
      return actor.getMaxLength();
    },
    enabled: !!actor && !isActorFetching,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (text: string) => {
      if (!actor) throw new Error('Backend not available');
      await actor.sendMessage(text);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });

  return {
    messages: messagesQuery.data || [],
    isLoading: messagesQuery.isLoading,
    sendMessage: sendMessageMutation.mutateAsync,
    isSending: sendMessageMutation.isPending,
    maxLength: Number(maxLengthQuery.data || BigInt(280)),
  };
}

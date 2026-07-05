import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAnimatedText } from '@/hooks/use-animated-text';
import { useIntegratedAi } from '@/hooks/use-integrated-ai';

const MAX_IMAGES = 10;
const MAX_IMAGE_SIZE = 20 * 1024 * 1024;
const VALID_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const getImageKey = file => `${file.name}:${file.size}:${file.lastModified}`;

export default function IntegratedAiChat({ systemContext, onInterceptMessage }) {
	const [input, setInput] = useState('');
	const [selectedImages, setSelectedImages] = useState([]);
	const { messages, isStreaming, isLoadingHistory, sendMessage, clearMessages, addLocalMessage } = useIntegratedAi();
	const messagesEndRef = useRef(null);
	const fileInputRef = useRef(null);

	const imagePreviews = useMemo(() => selectedImages.map(file => ({
		key: getImageKey(file),
		file,
		url: URL.createObjectURL(file),
	})), [selectedImages]);

	useEffect(() => () => {
		imagePreviews.forEach(preview => URL.revokeObjectURL(preview.url));
	}, [imagePreviews]);

	const lastMessage = messages[messages.length - 1];
	const isLastMessageStreaming = isStreaming && lastMessage?.role === 'assistant';
	const animatedText = useAnimatedText(isLastMessageStreaming ? lastMessage.content : '');

	useEffect(() => {
		const scrollToBottom = () => {
			if (messagesEndRef.current) {
				messagesEndRef.current.scrollIntoView({
					behavior: 'smooth',
					block: 'end',
				});
			}
		};

		scrollToBottom();
	}, [messages]);

	const handleSubmit = useCallback((e) => {
		e.preventDefault();

		const trimmed = input.trim();

		if ((!trimmed && selectedImages.length === 0) || isStreaming) {
			return;
		}

		if (onInterceptMessage && selectedImages.length === 0) {
			const localResponse = onInterceptMessage(trimmed);
			if (localResponse) {
				addLocalMessage('user', trimmed);
				addLocalMessage('assistant', localResponse);
				setInput('');
				return;
			}
		}

		setInput('');
		sendMessage(trimmed, selectedImages, systemContext);
		setSelectedImages([]);
	}, [input, selectedImages, isStreaming, sendMessage, systemContext, onInterceptMessage, addLocalMessage]);

	const handleImageSelect = useCallback((e) => {
		const files = Array.from(e.target.files || []);
		const validFiles = files.filter(file => VALID_IMAGE_TYPES.includes(file.type) && file.size <= MAX_IMAGE_SIZE);

		setSelectedImages((prev) => {
			const uniqueFilesMap = new Map(prev.map(file => [getImageKey(file), file]));
			validFiles.forEach(file => uniqueFilesMap.set(getImageKey(file), file));
			return Array.from(uniqueFilesMap.values()).slice(0, MAX_IMAGES);
		});

		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
	}, [fileInputRef]);

	const removeImage = useCallback((index) => {
		setSelectedImages(prev => prev.filter((_, i) => i !== index));
	}, []);

	return (
		<div className="flex flex-col h-full max-w-2xl mx-auto">
			<div className="flex items-center justify-between p-4 border-b bg-white">
				<h2 className="text-lg font-semibold text-gray-900">Health Assistant</h2>
			{messages.length > 0 && (
				<button
					onClick={clearMessages}
					disabled={isStreaming}
					className="text-sm font-medium text-gray-500 hover:text-gray-700 disabled:opacity-50 transition-colors"
				>
					Clear Chat
				</button>
			)}
			</div>

			<div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth bg-gray-50/50">
				{isLoadingHistory && (
					<div className="text-center text-sm text-gray-400 py-4 flex items-center justify-center gap-2">
						<div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"/> Loading history...
					</div>
				)}
				{messages.length === 0 && !isLoadingHistory && (
					<div className="flex items-center justify-center h-full text-center text-gray-400">
						<div>
							<p className="mb-2">👋 How can I help with your health today?</p>
							<p className="text-xs">Ask me about your risk level, predicted conditions, or next steps.</p>
						</div>
					</div>
				)}
				{messages.map((msg, i) => {
					const isLastStreamingMessage = isStreaming && i === messages.length - 1 && msg.role === 'assistant';
					const displayContent = isLastStreamingMessage ? animatedText : msg.content;

					return (
						<div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
							<div
								className={`max-w-[85%] rounded-2xl px-5 py-3 shadow-sm ${
									msg.role === 'user'
										? 'bg-primary text-white rounded-br-sm'
										: 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
								}`}
							>
								<p className="whitespace-pre-wrap leading-relaxed">{displayContent}</p>
								{msg.images?.map((url, j) => (
									<img
										key={j}
										src={url}
										alt="AI generated"
										className="mt-3 rounded-lg border border-gray-100 max-w-full"
									/>
								))}
								{msg.role === 'assistant' && isStreaming && i === messages.length - 1 && !msg.content && (
									<span className="inline-block w-1.5 h-4 bg-primary/40 animate-pulse ml-1" />
								)}
							</div>
						</div>
					);
				})}
				<div ref={messagesEndRef} className="h-1" />
			</div>

			<div className="p-4 border-t bg-white">
				{selectedImages.length > 0 && (
					<div className="mb-3 flex gap-2 flex-wrap">
						{imagePreviews.map(({ key, file, url }, index) => (
							<div key={key} className="relative group">
								<img
									src={url}
									alt={file.name}
									className="w-16 h-16 object-cover rounded-lg border shadow-sm"
								/>
								<button
									type="button"
									onClick={() => removeImage(index)}
									className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-all shadow-sm"
								>
									×
								</button>
							</div>
						))}
					</div>
				)}
				<form onSubmit={handleSubmit} className="flex gap-2">
					<input
						ref={fileInputRef}
						type="file"
						accept={VALID_IMAGE_TYPES.join(',')}
						multiple
						onChange={handleImageSelect}
						className="hidden"
						disabled={isStreaming || isLoadingHistory}
					/>
					<button
						type="button"
						onClick={() => fileInputRef.current?.click()}
						className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 transition-colors"
						disabled={isStreaming || isLoadingHistory || selectedImages.length >= MAX_IMAGES}
						title="Upload images"
					>
						📎
					</button>
					<input
						type="text"
						value={input}
						onChange={e => setInput(e.target.value)}
						placeholder="Ask a health question..."
						className="flex-1 rounded-xl border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
						disabled={isStreaming || isLoadingHistory}
					/>
					<button
						type="submit"
						disabled={isStreaming || (!input.trim() && selectedImages.length === 0)}
						className="flex-shrink-0 px-5 font-medium rounded-xl bg-primary text-white hover:bg-primary/90 disabled:opacity-50 disabled:bg-gray-300 transition-all"
					>
						Send
					</button>
				</form>
			</div>
		</div>
	);
}
"use strict";

const allowedUrls = ["https://app.chatzy.ai", "https://dev-app.chatzy.ai", "http://localhost:5173"];
const baseAPIUrl = "https://api.chatzy.ai";
const iframeBaseUrl = "https://app.chatzy.ai/chatbot-iframe";

const initialize = async () => {
    if (window.__CHATZY_WIDGET_LOADED__) return;
    window.__CHATZY_WIDGET_LOADED__ = true;

    const chatzyStylesResponse = await fetch("https://app.chatzy.ai/assets/iframe/css/global.css");
    const chatzyStyles = await chatzyStylesResponse.text();

    let chatbotIconUrl = "";
    let chatbotId = "";
    let squadId = "";
    let isMobile = false;
    let isChatbotVisible = false;
    let messageBubbleElement = "";
    let shadowRoot = null;

    // Create shadow DOM container
    function createShadowContainer() {
        const shadowHost = document.createElement("div");
        shadowHost.id = "chatzy-shadow-host";
        shadowRoot = shadowHost.attachShadow({ mode: "open" });

        // Inject styles into shadow DOM
        const styleElement = document.createElement("style");
        styleElement.textContent = chatzyStyles;
        shadowRoot.appendChild(styleElement);

        return shadowHost;
    }

    function createIframe() {
        const iframe = document.createElement("iframe");
        iframe.src = `${iframeBaseUrl}/${chatbotId}?parentUrl=${encodeURIComponent(window.location.href)}${squadId ? `&squad_id=${squadId}` : ""}`;
        iframe.allow = "microphone *";
        iframe.sandbox = "allow-same-origin allow-scripts allow-popups allow-forms allow-popups-to-escape-sandbox allow-top-navigation";
        iframe.id = "chatzy-iframe";
        iframe.style.visibility = "hidden";

        iframe.addEventListener("load", () => {
            // ✅ FIXED: Query from shadowRoot
            const loader = shadowRoot.querySelector(".chatzy-loader");
            if (loader) {
                loader.style.display = "none";
            }
            iframe.style.visibility = "unset";
        });

        return iframe;
    }

    function createLoader() {
        const loader = document.createElement("div");
        loader.className = "chatzy-loader";
        return loader;
    }

    function createDiv(className) {
        const div = document.createElement("div");
        div.className = className;
        return div;
    }

    function playPopSound() {
        const audio = new Audio("https://chatzy-kb-store.s3.amazonaws.com/icons/message_pop_sound.mp3");
        audio.play();
    }

    function parseMarkdown(markdownText) {
        const htmlText = markdownText
            .replace(/^### (.*$)/gim, "<h3>$1</h3>")
            .replace(/^## (.*$)/gim, "<h2>$1</h2>")
            .replace(/^# (.*$)/gim, "<h1>$1</h1>")
            .replace(/^\> (.*$)/gim, "<blockquote>$1</blockquote>")
            .replace(/\*\*(.*)\*\*/gim, "<strong>$1</strong>")
            .replace(/\*(.*)\*/gim, "<em>$1</em>")
            .replace(/\~\~(.*)\~\~/gim, "<del>$1</del>")
            .replace(/\`(.*?)\`/gim, "<code>$1</code>")
            .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
            .replace(/\n$/gim, "<br />");

        return htmlText.trim();
    }

    function handlePostMessage(event) {
        if (allowedUrls.includes(event.origin)) {
            if (event.data?.type === "closeButtonClicked") {
                isChatbotVisible = false;
                updateChatbotDisplay();
            } else if (event.data?.type === "messageBubble") {
                if (sessionStorage.getItem("chatzy_message_bubble_shown") !== "true") {
                    // ✅ FIXED: Query from shadowRoot
                    if (!shadowRoot.querySelector(".chatzy-message-bubble-wrap")) {
                        messageBubbleElement = createMessageBubbleElement(event.data?.data?.messages ?? []);
                        // ✅ FIXED: Query from shadowRoot
                        const chatbotWrapper = shadowRoot.querySelector(".chatzy-chatbot-wrapper");
                        chatbotWrapper.appendChild(messageBubbleElement);

                        // Play pop sound after appending the message bubble
                        playPopSound();
                    }
                }
            }
        }
    }

    function updateChatbotDisplay() {
        // ✅ FIXED: Query from shadowRoot
        const chatContainer = shadowRoot.querySelector(".chatzy-chatbot-container");
        const mobileChatContainer = shadowRoot.querySelector(".chatzy-chatbot-container-mobile");
        const iconButton = shadowRoot.querySelector(".chatzy-chatbot-icon");

        if (isMobile) {
            isChatbotVisible ? mobileChatContainer.classList.add("show") : mobileChatContainer.classList.remove("show");
        } else {
            isChatbotVisible ? chatContainer.classList.add("show") : chatContainer.classList.remove("show");
        }

        if (iconButton) {
            if (isChatbotVisible) {
                iconButton.style.display = "none";
            } else {
                setTimeout(() => {
                    iconButton.style.display = "block";
                }, 300);
            }
        }

        const iframe = shadowRoot.querySelector("#chatzy-iframe");

        if (iframe?.contentWindow) {
            if (isChatbotVisible) {
                iframe.contentWindow.postMessage({ type: "CHATBOT_OPENED" }, "*");
            } else {
                iframe.contentWindow.postMessage({ type: "CHATBOT_CLOSED" }, "*");
            }
        }
    }

    function createChatIcon(iconUrl, toggleVisibility) {
        const iconButton = document.createElement("button");
        iconButton.className = "chatzy-chatbot-icon";
        const iconImage = document.createElement("img");
        iconImage.src = iconUrl;
        iconImage.alt = "Chatzy chatbot";
        iconImage.onload = function () {
            iconButton.appendChild(iconImage);
            iconButton.addEventListener("click", function () {
                isChatbotVisible = !isChatbotVisible;
                toggleVisibility();
                sessionStorage.setItem("chatzy_message_bubble_shown", "true");

                if (messageBubbleElement) {
                    messageBubbleElement.style.display = "none";
                }
            });
            // ✅ FIXED: Query from shadowRoot
            shadowRoot.querySelector(".chatzy-chatbot-wrapper").appendChild(iconButton);
        };

        return iconButton;
    }

    function createMessageBubbleElement(messages) {
        const wrapper = document.createElement("div");
        wrapper.className = "chatzy-message-bubble-wrap";

        const bubbleCloseBtn = createDiv("chatzy-message-bubble-wrap-close-btn");
        bubbleCloseBtn.innerHTML = "✕";
        bubbleCloseBtn.addEventListener("click", function () {
            wrapper.style.display = "none";
            sessionStorage.setItem("chatzy_message_bubble_shown", "true");
        });
        wrapper.appendChild(bubbleCloseBtn);

        messages?.forEach((message) => {
            const messageDiv = document.createElement("div");
            messageDiv.className = "chatzy-message-bubble";
            messageDiv.innerHTML = parseMarkdown(message.content);
            wrapper.appendChild(messageDiv);
            messageDiv.addEventListener("click", function () {
                isChatbotVisible = !isChatbotVisible;
                updateChatbotDisplay();
                wrapper.style.display = "none";
                sessionStorage.setItem("chatzy_message_bubble_shown", "true");
            });
        });

        return wrapper;
    }

    (() => {
        isMobile = /Mobi|Android|iPad|Tablet|iPhone|iPod/.test(navigator.userAgent);

        const scriptElement = document.querySelector(".chatzy_widget_script");
        chatbotId = scriptElement ? scriptElement.id : "";
        squadId = scriptElement?.dataset?.squadId ?? "";

        if (chatbotId) {
            fetch(`${baseAPIUrl}/get_bot_interface?chatbot_id=${chatbotId}`)
                .then((response) => response.json())
                .then((data) => {
                    const settings = data?.data?.settings[0];
                    chatbotIconUrl = settings?.chatbot_icon_url;

                    const shadowHost = createShadowContainer();
                    document.body.appendChild(shadowHost);

                    const chatWrapper = createDiv("chatzy-chatbot-wrapper");
                    const chatIcon = createChatIcon(chatbotIconUrl, updateChatbotDisplay);

                    const containerClass = isMobile ? "chatzy-chatbot-container-mobile" : "chatzy-chatbot-container";
                    const chatContainer = createDiv(containerClass);
                    const loader = createLoader();
                    chatContainer.appendChild(loader);
                    chatContainer.appendChild(createIframe());
                    chatWrapper.appendChild(chatContainer);

                    shadowRoot.appendChild(chatWrapper);

                    window.addEventListener("message", handlePostMessage);
                })
                .catch((error) => console.error("Error getting Chatzy Bot interface: ", error));
        }
    })();
};

function onReady(fn) {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fn, { once: true });
    } else {
        fn();
    }
}

onReady(function () {
    initialize();
});

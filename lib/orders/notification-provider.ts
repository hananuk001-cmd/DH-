/**
 * Server-only integration seam for future order notifications. An official
 * WhatsApp Business Cloud API adapter can implement this contract later;
 * customer Click-to-Chat links remain a separate manual-send flow.
 */
export type OrderNotification = {
  orderNumber: string;
  recipient: string;
  message: string;
};

export type NotificationReceipt = {
  providerMessageId: string;
};

export interface OrderNotificationProvider {
  sendOrderNotification(
    notification: OrderNotification,
  ): Promise<NotificationReceipt>;
}

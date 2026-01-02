import { lastValueFrom } from "rxjs";
import { authClient } from "src/infrastructure/grpc/auth.client";
import { TelegrafContext } from "src/shared/interfaces";
import { callUnary } from "src/shared/utils";
import { Telegraf } from "telegraf";

import {
	TelegramCompleteRequest,
	TelegramCompleteResponse,
} from "@mondocinema/contracts/gen/auth";

export function registerContactHandler(bot: Telegraf<TelegrafContext>) {
	bot.on("contact", async (ctx) => {
		const phone = ctx.message.contact.phone_number;

		if (!ctx.chat.id && !ctx.session.id) {
			return ctx.reply(
				"Произошла ошибка. Пожалуйста, начните процесс через сайт.",
			);
		}

		const request: TelegramCompleteRequest = {
			sessionId: ctx.session.id!,
			phone,
		};

		const { sessionId } = await callUnary<TelegramCompleteResponse>(
			authClient.telegramComplete.bind(authClient),
			request,
		);

		await ctx.reply("Регистрация успешно завершена!", {
			reply_markup: {
				inline_keyboard: [
					[
						{
							text: "Вернуться на сайт",
							url: `https://mondocinema.ru/auth/tg-finalize?sessionId=${sessionId}`,
						},
					],
				],
				remove_keyboard: true,
			},
		});
	});
}

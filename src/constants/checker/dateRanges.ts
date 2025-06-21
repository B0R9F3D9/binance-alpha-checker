export const DATE_RANGES: {
	label: string;
	from: Date | undefined;
	to: Date | undefined;
}[] = [
	{ label: 'All Time', from: undefined, to: undefined },
	{
		label: 'Today',
		from: new Date(new Date().setDate(new Date().getDate() - 1)),
		to: new Date(),
	},
	{
		label: 'Yesterday',
		from: new Date(new Date().setDate(new Date().getDate() - 2)),
		to: new Date(new Date().setDate(new Date().getDate() - 1)),
	},
	// ...QUESTS.filter(
	// 	(quest, index, self) =>
	// 		index ===
	// 		self.findIndex(
	// 			item => item.name + item.subname === quest.name + quest.subname,
	// 		),
	// ).map(quest => ({
	// 	label: `${quest.name} ${quest.subname ? quest.subname : ''}`,
	// 	from: quest.startDate,
	// 	to: quest.endDate,
	// })),
];

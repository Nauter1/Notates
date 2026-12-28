// saudh8sdhfuisdhuazhaufhosufhfuzsifhsefiezs
// async getByUserId(req: express.Request, res: express.Response) {
//         const userID = req.params.userId;
//         if (typeof userID !== "string" || !userID) {
//             return res.status(400).json({
//                 error: "Invalid or missing userID"
//             });
//         }

//         try {
//             const news = await db.news.findAll({
//                 where: { UserID: userID }
//             });
//             if (!news || news.length === 0) {
//                 return res.status(404).json({
//                     errpr: `no news posts found for le user id: ${userID}`
//                 });
//             }

//             return res.status(200).json(news);
//         } catch (err) {
//             console.error("Error retrieving news by user: ", err);
//             return res.status(500).json({
//                 error: "Failed to retrieve news posts for this user"
//             });
//         } 
//     }
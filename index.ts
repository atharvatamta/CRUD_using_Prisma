import express from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();

app.use(express.json());

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
//reading operation
app.get("/users", async (_, res) => {
  const users = await prisma.user.findMany({
    where: {
      nationality: {
        in: ["Irish", "German", "Portuguese"],
      },
    },
  });
  res.json(users);
});
//updating operation
app.put("/users", async (_, res) => {
  const updatedUser = await prisma.user.update({
    where: {
      email: "pedro@example.com",
    },
    data: {
      name: "Atharva",
      nationality: "Indian",
      email:"atharva@tech.com",
      age : 22
    },
  });
  res.json(updatedUser);
});

app.delete("/users", async(_, res)=>{
  const deletedUser = await prisma.user.delete({
    where: {
      id: 7
    }
  })
  res.json(deletedUser)
})
// app.get("/user", async (_, res) => {
//   const users = await prisma.user.findMany({
//     where: {
//       OR: [
//         {
//           nationality: "Brazilian",
//         },{
//           age : {
//             gt :28
//           }
//         }
//       ],
//     },
//   });
//   res.json(users);
// });

// app.put("/users", async (_, res) => {
//   const updatedUser = await prisma.user.update({
//     where: { email: "pedro@example.com" },
//     data: {
//       age: 35,
//       isMarried: true,
//     },
//   });
//   res.json(updatedUser);
// });

// app.delete("/users", async (_, res) => {
//   const deletedUsers = await prisma.user.deleteMany({
//     where: { age: { gt: 30 } },
//   });
//   res.json(deletedUsers);
// });

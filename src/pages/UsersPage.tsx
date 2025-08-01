// src/pages/UsersPage.tsx
import {
    Box,
    Button,
    Center,
    Text,
    Image,
    Heading,
    SimpleGrid,
    HStack,
    Flex,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { getRandomUsers } from "../api/api";
import type { RandomUser } from "../types/user";
import UserDetail from "../components/UserDetail";

export default function UsersPage() {
    const [users, setUsers] = useState<RandomUser[]>([]);
    const [selectedUser, setSelectedUser] = useState<RandomUser | null>(null);
    const [genderFilter, setGenderFilter] = useState<"all" | "female" | "male">("all");

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        const data = await getRandomUsers(15);
        setUsers(data);
    };

    const filteredUsers = users.filter((user) => {
        if (genderFilter === "all") return true;
        return user.gender === genderFilter;
    });

    return (
        <Center minH="100vh" p={4}>
            <Box maxW="1200px" mx="auto" w="100%">
                <Heading size="lg" mb={4} textAlign={"center"}>Users</Heading>
                <Flex justify={"center"} mb={4}>

                    <HStack spacing={4} mb={4}>
                        <Button onClick={() => setGenderFilter("all")} colorScheme={genderFilter === "all" ? "teal" : "gray"}>All</Button>
                        <Button onClick={() => setGenderFilter("female")} colorScheme={genderFilter === "female" ? "red" : "pink"}>Female</Button>
                        <Button onClick={() => setGenderFilter("male")} colorScheme={genderFilter === "male" ? "blue" : "green"}>Male</Button>
                    </HStack>
                </Flex>
                {selectedUser ? (
                    <UserDetail user={selectedUser} onBack={() => setSelectedUser(null)} />
                ) : (
                    <>
                        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
                            {filteredUsers.map((user, idx) => (
                                <Box
                                    key={idx}
                                    p={4}
                                    bg="white"
                                    rounded="md"
                                    shadow="md"
                                    textAlign="center"
                                    _hover={{ cursor: "pointer", bg: "teal.100" }}
                                    onClick={() => setSelectedUser(user)}
                                >
                                    <Image
                                        borderRadius="full"
                                        boxSize="80px"
                                        src={user.picture.large}
                                        alt={user.name.first}
                                        mx="auto"
                                        mb={2}
                                    />
                                    <Text fontWeight="bold">{user.name.title} {user.name.first} {user.name.last}</Text>
                                    <Text>{user.email}</Text>
                                    <Text>📍 {user.location.city}, {user.location.country}</Text>
                                </Box>
                            ))}
                        </SimpleGrid>

                        <Flex justify={"center"} mt={6}>
                            <Button colorScheme="teal" onClick={loadUsers}>
                                Load More Users
                            </Button>
                        </Flex>
                    </>
                )}
            </Box>
        </Center>
    );
}

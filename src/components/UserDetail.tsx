import {
    Box,
    Button,
    Flex,
    Image,
    Text,
    VStack,
    Heading,
} from "@chakra-ui/react"
import type { RandomUser } from "@/types/user"

interface Props {
    user: RandomUser
    onBack: () => void
}

export default function UserDetail({ user, onBack }: Props) {
    return (
        <Box p={8} maxW="900px" mx="auto" bg={"teal.300"} borderRadius={16}>
            <Flex
                direction={{ base: "column", md: "row" }}
                gap={8}
                align={{ base: "center", md: "flex-start" }}
            >

                <Image
                    borderRadius="full"
                    boxSize="200px"
                    src={user.picture.large}
                    alt={user.name.first}
                    objectFit="cover"
                />

                <VStack align="flex-start" spacing={3} flex="1">
                    <Heading size="lg">
                        {user.name.title} {user.name.first} {user.name.last}
                    </Heading>
                    <Text><strong>Email:</strong> {user.email}</Text>
                    <Text><strong>Phone:</strong> {user.phone}</Text>
                    <Text><strong>Cell:</strong> {user.cell}</Text>
                    <Text>
                        <strong>Address:</strong>{" "}
                        {user.location.street.number} {user.location.street.name},{" "}
                        {user.location.city}, {user.location.state}, {user.location.country}
                    </Text>
                    <Text><strong>DOB:</strong> {new Date(user.dob.date).toLocaleDateString()}</Text>
                    <Text><strong>Registered:</strong> {new Date(user.registered.date).toLocaleDateString()}</Text>
                    <Text><strong>Gender:</strong> {user.gender}</Text>
                    <Text><strong>Nationality:</strong> {user.nat}</Text>
                    <Text><strong>ID:</strong> {user.id.name} - {user.id.value}</Text>

                    <Button mt={4} colorScheme="teal" onClick={onBack}>
                        Back to List
                    </Button>
                </VStack>
            </Flex>
        </Box>
    )
}

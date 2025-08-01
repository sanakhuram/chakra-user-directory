import { Box, Flex, HStack, Link, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom"

export default function NavBar() {
    return (
        <Box
            bg="pink.800"
            color="white"
            px={6}
            boxShadow="md"
            position="sticky"
            top="0"
            zIndex="999"
        >
            <Flex direction={"column"} align={"center"}>
                <Text fontSize="2xl" fontWeight="bold" mb={2}>
                    {" "}
                    🌐{" "}
                </Text>

                <HStack spacing={8} mb={6}>
                    <Link
                        as={RouterLink} to="/"
                        fontWeight="medium"
                        _hover={{ textDecoration: "underline" }}
                    >
                        Home
                    </Link>
                    <Link
                        as={RouterLink} to="/users"
                        fontWeight="medium"
                        _hover={{ textDecoration: "underline" }}
                    >
                        Users
                    </Link>
                    <Link
                        as={RouterLink} to="/contact"
                        fontWeight="medium"
                        _hover={{ textDecoration: "underline" }}
                    >
                        Contact
                    </Link>
                </HStack>
            </Flex>
        </Box>
    );
}

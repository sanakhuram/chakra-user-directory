import { Box, HStack, Link, Text } from "@chakra-ui/react";

export default function Footer() {
    return (
        <Box
            bg="pink.800"
            color="white"
            px={6}
            boxShadow="md"
            position="sticky"
            top="0"
            zIndex="999"
            mt={10}
            py={6}
        >
            <HStack justify={"center"} mt={4} fontSize={"sm"}>
                <Link href="#">Privacy Policy</Link>
                <Link href="#">Terms of Service</Link>
                <Link href="#">Contact</Link>
            </HStack>
            <Text textAlign="center" mt={4} fontSize="sm">
                © {new Date().getFullYear()} MyApp. All rights reserved.
            </Text>
        </Box>
    )
}
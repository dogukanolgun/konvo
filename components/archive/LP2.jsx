"use client";

import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  Stack,
  Grid,
  VStack,
  HStack,
  Badge,
  Icon,
  SimpleGrid,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  IoCheckmarkCircle,
  IoSparkles,
  IoShieldCheckmark,
  IoClose,
} from "react-icons/io5";
import {
  BsArrowRight,
  BsGraphUpArrow,
  BsRobot,
  BsChatDots,
  BsGear,
} from "react-icons/bs";
import { FiTarget, FiRepeat, FiUserCheck } from "react-icons/fi";

const MotionBox = motion.create(Box);
const MotionVStack = motion.create(VStack);

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export default function LandingPage() {
  return (
    <Box bg="white" overflowX="hidden">
      {/* Hero Section */}
      <Box
        position="relative"
        minH="100vh"
        display="flex"
        alignItems="center"
        py={{ base: 20, lg: 0 }}
        overflow="hidden"
      >
        {/* Premium gradient background */}
        <Box
          position="absolute"
          inset={0}
          bg="linear-gradient(135deg, #fafafa 0%, #ffffff 50%, #f0f4ff 100%)"
          zIndex={0}
        />

        {/* Subtle grid pattern */}
        <Box
          position="absolute"
          inset={0}
          opacity={0.4}
          bgImage="radial-gradient(circle at 1px 1px, rgba(0,0,0,0.03) 1px, transparent 0)"
          bgSize="40px 40px"
          zIndex={0}
        />

        {/* Ambient glow effects */}
        <Box
          position="absolute"
          top="-20%"
          right="-10%"
          w="800px"
          h="800px"
          bg="radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)"
          zIndex={0}
        />
        <Box
          position="absolute"
          bottom="-30%"
          left="-10%"
          w="600px"
          h="600px"
          bg="radial-gradient(circle, rgba(168, 85, 247, 0.05) 0%, transparent 70%)"
          zIndex={0}
        />

        <Container
          maxW="6xl"
          px={{ base: 6, md: 12, lg: 16 }}
          position="relative"
          zIndex={1}
        >
          <MotionVStack
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            spacing={8}
            textAlign="center"
            maxW="4xl"
            mx="auto"
          >
            {/* Badge */}
            <MotionBox variants={fadeInUp}>
              <HStack
                spacing={2}
                bg="gray.900"
                color="white"
                px={4}
                py={2}
                rounded="full"
                fontSize="sm"
                fontWeight="medium"
              >
                <Icon as={IoSparkles} color="yellow.400" />
                <Text>AI-Powered Lead Generation</Text>
              </HStack>
            </MotionBox>

            {/* Headline */}
            <MotionBox variants={fadeInUp}>
              <Heading
                as="h1"
                fontSize={{ base: "4xl", md: "5xl", lg: "6xl", xl: "7xl" }}
                fontWeight="800"
                lineHeight="1.05"
                letterSpacing="-0.02em"
                color="gray.900"
              >
                Fill Your Pipeline with
                <br />
                <Box
                  as="span"
                  position="relative"
                  _after={{
                    content: '""',
                    position: "absolute",
                    bottom: "8px",
                    left: 0,
                    right: 0,
                    height: "12px",
                    bg: "linear-gradient(90deg, rgba(59, 130, 246, 0.3) 0%, rgba(147, 51, 234, 0.3) 100%)",
                    zIndex: -1,
                    rounded: "full",
                  }}
                >
                  Qualified Leads
                </Box>{" "}
                — Automatically
              </Heading>
            </MotionBox>

            {/* Subheadline */}
            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "lg", md: "xl", lg: "2xl" }}
                color="gray.600"
                lineHeight="1.7"
                maxW="3xl"
                fontWeight="400"
              >
                AI-personalized outreach that starts conversations, books calls,
                and brings in new customers{" "}
                <Box as="span" color="gray.900" fontWeight="600">
                  while you focus on serving clients.
                </Box>
              </Text>
            </MotionBox>

            {/* CTAs */}
            <MotionBox variants={fadeInUp} pt={6}>
              <Stack
                direction={{ base: "column", sm: "row" }}
                spacing={4}
                justify="center"
              >
                <Button
                  size="lg"
                  h={16}
                  px={10}
                  bg="gray.900"
                  color="white"
                  fontSize="lg"
                  fontWeight="bold"
                  rounded="full"
                  _hover={{
                    bg: "gray.800",
                    transform: "translateY(-2px)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                  }}
                  transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                  boxShadow="0 10px 30px rgba(0,0,0,0.1)"
                  rightIcon={<BsArrowRight />}
                >
                  Book a Strategy Call
                </Button>
                <Button
                  size="lg"
                  h={16}
                  px={10}
                  variant="outline"
                  borderWidth={2}
                  borderColor="gray.300"
                  color="gray.700"
                  fontSize="lg"
                  fontWeight="semibold"
                  rounded="full"
                  _hover={{
                    bg: "gray.50",
                    borderColor: "gray.400",
                  }}
                  transition="all 0.3s"
                >
                  Watch Demo
                </Button>
              </Stack>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* Why You're Here Section */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg="gray.900"
        position="relative"
        overflow="hidden"
      >
        {/* Gradient orbs */}
        <Box
          position="absolute"
          top="-20%"
          left="-10%"
          w="500px"
          h="500px"
          bg="radial-gradient(circle, rgba(239, 68, 68, 0.1) 0%, transparent 60%)"
        />
        <Box
          position="absolute"
          bottom="-20%"
          right="-10%"
          w="600px"
          h="600px"
          bg="radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 60%)"
        />

        <Container
          maxW="6xl"
          px={{ base: 6, md: 12 }}
          position="relative"
          zIndex={1}
        >
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="4xl"
              mx="auto"
            >
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "5xl", lg: "6xl" }}
                fontWeight="800"
                color="white"
                lineHeight="1.1"
                mb={6}
              >
                Growing a business shouldn&apos;t require
                <br />
                <Box as="span" color="red.400">
                  living in the DMs.
                </Box>
              </Heading>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.400"
                maxW="2xl"
                mx="auto"
              >
                But most founders struggle with:
              </Text>
            </MotionBox>

            {/* Problem cards - 3 column grid */}
            <Grid
              templateColumns={{
                base: "1fr",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              }}
              gap={4}
              w="full"
              maxW="5xl"
              mx="auto"
            >
              {[
                "Inconsistent leads",
                "Slow months",
                "Manual outreach",
                "Low reply rates",
                "No time to follow up",
                "Expensive appointment setters",
              ].map((problem, index) => (
                <Box
                  key={index}
                  bg="whiteAlpha.50"
                  backdropFilter="blur(20px)"
                  border="1px solid"
                  borderColor="whiteAlpha.100"
                  rounded="xl"
                  p={5}
                  _hover={{
                    bg: "whiteAlpha.100",
                    borderColor: "red.500",
                  }}
                  transition="all 0.3s"
                >
                  <HStack spacing={3}>
                    <Icon as={IoClose} boxSize={5} color="red.400" />
                    <Text fontSize="lg" fontWeight="medium" color="white">
                      {problem}
                    </Text>
                  </HStack>
                </Box>
              ))}
            </Grid>

            {/* Bottom callout */}
            <MotionBox
              variants={fadeInUp}
              bg="linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)"
              border="1px solid"
              borderColor="blue.500"
              rounded="2xl"
              p={{ base: 8, md: 12 }}
              maxW="4xl"
              mx="auto"
              textAlign="center"
            >
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color="white"
                lineHeight="1.6"
              >
                Meanwhile your best clients are out there —{" "}
                <Box as="span" fontWeight="bold" color="blue.400">
                  but you&apos;re not reaching them.
                </Box>
              </Text>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* The Solution Section */}
      <Box py={{ base: 24, lg: 32 }} bg="white" position="relative">
        <Container maxW="6xl" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="4xl"
              mx="auto"
            >
              <Badge
                colorScheme="blue"
                px={4}
                py={2}
                rounded="full"
                fontSize="sm"
                fontWeight="semibold"
                mb={6}
              >
                THE SOLUTION
              </Badge>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color="gray.900"
                lineHeight="1.2"
                mb={6}
              >
                We Build an AI-Powered Outreach Machine
                <br />
                <Box as="span" color="blue.600">
                  That Works 24/7
                </Box>
              </Heading>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.600"
                maxW="3xl"
                mx="auto"
              >
                We identify your ideal buyers, send personalized messages at
                scale, follow up automatically, and turn cold contacts into warm
                conversations.
              </Text>
            </MotionBox>

            {/* Two cards */}
            <Grid
              templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }}
              gap={8}
              w="full"
            >
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="gray.50"
                  rounded="3xl"
                  p={{ base: 8, md: 10 }}
                  h="full"
                  border="1px solid"
                  borderColor="gray.100"
                  textAlign="center"
                >
                  <Icon
                    as={BsGraphUpArrow}
                    boxSize={12}
                    color="blue.500"
                    mb={6}
                  />
                  <Heading
                    as="h3"
                    fontSize="2xl"
                    fontWeight="bold"
                    color="gray.900"
                    mb={4}
                  >
                    You get a pipeline full of qualified prospects.
                  </Heading>
                  <Text fontSize="lg" color="gray.600">
                    More conversations, more calls, more clients — without the
                    manual work.
                  </Text>
                </Box>
              </MotionBox>

              <MotionBox variants={fadeInUp}>
                <Box
                  bg="linear-gradient(145deg, #1a1a2e 0%, #0f172a 100%)"
                  rounded="3xl"
                  p={{ base: 8, md: 10 }}
                  h="full"
                  textAlign="center"
                  position="relative"
                  overflow="hidden"
                >
                  <Box
                    position="absolute"
                    top={0}
                    right={0}
                    w="200px"
                    h="200px"
                    bg="radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 60%)"
                  />
                  <Icon
                    as={BsRobot}
                    boxSize={12}
                    color="blue.400"
                    mb={6}
                    position="relative"
                    zIndex={1}
                  />
                  <Heading
                    as="h3"
                    fontSize="2xl"
                    fontWeight="bold"
                    color="white"
                    mb={4}
                    position="relative"
                    zIndex={1}
                  >
                    We handle everything behind the scenes.
                  </Heading>
                  <Text
                    fontSize="lg"
                    color="gray.400"
                    position="relative"
                    zIndex={1}
                  >
                    From targeting to messaging to booking — you just show up to
                    calls.
                  </Text>
                </Box>
              </MotionBox>
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* How It Works Section */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg="linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)"
      >
        <Container maxW="6xl" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="3xl"
              mx="auto"
            >
              <Badge
                bg="gray.900"
                color="white"
                px={4}
                py={2}
                rounded="full"
                fontSize="sm"
                fontWeight="semibold"
                mb={6}
              >
                HOW IT WORKS
              </Badge>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color="gray.900"
                lineHeight="1.2"
              >
                Your Path to Predictable Leads
              </Heading>
            </MotionBox>

            {/* Steps */}
            <VStack spacing={6} w="full" maxW="4xl" mx="auto">
              {[
                {
                  step: "01",
                  icon: FiTarget,
                  title: "Ideal Audience Mapping",
                  description:
                    "We identify your perfect prospects across platforms and communities — based on niche, intent, and buying behavior.",
                  color: "blue",
                },
                {
                  step: "02",
                  icon: BsChatDots,
                  title: "AI-Personalized Messaging",
                  description:
                    "Every message references the prospect's content, brand, or work. No templates. No mass blasts. Just human-sounding conversations at scale.",
                  color: "purple",
                },
                {
                  step: "03",
                  icon: FiRepeat,
                  title: "Automated Follow-Up System",
                  description:
                    "90% of deals happen in the follow-up. Our system ensures prospects never slip through the cracks.",
                  color: "green",
                },
                {
                  step: "04",
                  icon: FiUserCheck,
                  title: "Conversation Management",
                  description:
                    "Our team handles replies, pre-qualifies leads, and books calls directly into your calendar. (Scale & Elite Plans)",
                  color: "orange",
                },
                {
                  step: "05",
                  icon: BsGear,
                  title: "Weekly Optimization",
                  description:
                    "We test scripts, adjust audiences, and improve conversion every week to maximize your results.",
                  color: "pink",
                },
              ].map((item, index) => (
                <Box
                  key={index}
                  w="full"
                  bg="white"
                  rounded="2xl"
                  p={{ base: 6, md: 8 }}
                  border="1px solid"
                  borderColor="gray.200"
                  boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                  _hover={{
                    borderColor: `${item.color}.300`,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)",
                  }}
                  transition="all 0.4s"
                >
                  <HStack spacing={6} align="start">
                    <Box
                      w={16}
                      h={16}
                      rounded="2xl"
                      bg={`${item.color}.50`}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      flexShrink={0}
                    >
                      <Icon
                        as={item.icon}
                        boxSize={7}
                        color={`${item.color}.500`}
                      />
                    </Box>
                    <Box flex={1}>
                      <HStack spacing={3} mb={2}>
                        <Text
                          fontSize="sm"
                          fontWeight="bold"
                          color={`${item.color}.500`}
                        >
                          STEP {item.step}
                        </Text>
                      </HStack>
                      <Heading
                        as="h3"
                        fontSize="xl"
                        fontWeight="bold"
                        color="gray.900"
                        mb={2}
                      >
                        {item.title}
                      </Heading>
                      <Text color="gray.600" lineHeight="1.7">
                        {item.description}
                      </Text>
                    </Box>
                  </HStack>
                </Box>
              ))}
            </VStack>
          </MotionVStack>
        </Container>
      </Box>

      {/* Why We're Different Section */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg="gray.900"
        position="relative"
        overflow="hidden"
      >
        <Box
          position="absolute"
          top="50%"
          left="50%"
          transform="translate(-50%, -50%)"
          w="800px"
          h="800px"
          bg="radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 50%)"
        />

        <Container
          maxW="6xl"
          px={{ base: 6, md: 12 }}
          position="relative"
          zIndex={1}
        >
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="4xl"
              mx="auto"
            >
              <Badge
                bg="blue.500"
                color="white"
                px={4}
                py={2}
                rounded="full"
                fontSize="sm"
                fontWeight="semibold"
                mb={6}
              >
                WHY WE&apos;RE DIFFERENT
              </Badge>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color="white"
                lineHeight="1.2"
                mb={6}
              >
                AI + Human Intelligence ={" "}
                <Box as="span" color="blue.400">
                  Unfair Advantage
                </Box>
              </Heading>
            </MotionBox>

            {/* Not this / But this comparison */}
            <Grid
              templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }}
              gap={8}
              w="full"
            >
              {/* What we're NOT */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="whiteAlpha.50"
                  backdropFilter="blur(20px)"
                  border="1px solid"
                  borderColor="red.500"
                  rounded="2xl"
                  p={8}
                  h="full"
                >
                  <Text
                    fontSize="sm"
                    fontWeight="bold"
                    color="red.400"
                    mb={6}
                    textTransform="uppercase"
                    letterSpacing="wide"
                  >
                    What We&apos;re NOT
                  </Text>
                  <VStack spacing={4} align="start">
                    {[
                      "VA spam",
                      "Bot blasting",
                      "Generic templates",
                      '"Done-for-everyone" messages that destroy your brand',
                    ].map((item, index) => (
                      <HStack key={index} spacing={3}>
                        <Icon as={IoClose} boxSize={5} color="red.400" />
                        <Text color="gray.300" fontSize="lg">
                          {item}
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </MotionBox>

              {/* What we combine */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="whiteAlpha.50"
                  backdropFilter="blur(20px)"
                  border="1px solid"
                  borderColor="green.500"
                  rounded="2xl"
                  p={8}
                  h="full"
                >
                  <Text
                    fontSize="sm"
                    fontWeight="bold"
                    color="green.400"
                    mb={6}
                    textTransform="uppercase"
                    letterSpacing="wide"
                  >
                    What We Combine
                  </Text>
                  <VStack spacing={4} align="start">
                    {[
                      "Behavioral personalization",
                      "Niche-specific scripts",
                      "Real conversation flow",
                      "Optimized follow-ups",
                      "Data-driven targeting",
                    ].map((item, index) => (
                      <HStack key={index} spacing={3}>
                        <Icon
                          as={IoCheckmarkCircle}
                          boxSize={5}
                          color="green.400"
                        />
                        <Text color="gray.300" fontSize="lg">
                          {item}
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </MotionBox>
            </Grid>

            {/* Result callout */}
            <MotionBox
              variants={fadeInUp}
              bg="linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(59, 130, 246, 0.15) 100%)"
              border="1px solid"
              borderColor="green.500"
              rounded="2xl"
              p={{ base: 8, md: 12 }}
              maxW="3xl"
              mx="auto"
              textAlign="center"
            >
              <Text
                fontSize="sm"
                fontWeight="bold"
                color="green.400"
                mb={4}
                textTransform="uppercase"
                letterSpacing="wide"
              >
                The Result
              </Text>
              <Heading
                as="h3"
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                color="white"
              >
                High reply rates. High conversions.{" "}
                <Box as="span" color="green.400">
                  Zero effort from you.
                </Box>
              </Heading>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* Who This Works For Section */}
      <Box py={{ base: 24, lg: 32 }} bg="white">
        <Container maxW="6xl" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={12}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="4xl"
              mx="auto"
            >
              <Badge
                colorScheme="purple"
                px={4}
                py={2}
                rounded="full"
                fontSize="sm"
                fontWeight="semibold"
                mb={6}
              >
                WHO THIS IS FOR
              </Badge>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color="gray.900"
                lineHeight="1.2"
                mb={6}
              >
                Built for Anyone Who Needs Predictable Conversations
              </Heading>
            </MotionBox>

            {/* Audience types */}
            <SimpleGrid
              columns={{ base: 2, md: 3, lg: 4 }}
              spacing={4}
              w="full"
            >
              {[
                "Coaches",
                "Consultants",
                "Course creators",
                "Skool community owners",
                "Service providers",
                "Agencies",
                "SaaS founders",
                "Digital product sellers",
              ].map((audience, index) => (
                <Box
                  key={index}
                  bg="gray.50"
                  rounded="xl"
                  p={5}
                  textAlign="center"
                  border="1px solid"
                  borderColor="gray.100"
                  _hover={{
                    bg: "blue.50",
                    borderColor: "blue.200",
                  }}
                  transition="all 0.3s"
                >
                  <Text fontWeight="semibold" color="gray.800">
                    {audience}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>

            {/* Bottom callout */}
            <MotionBox
              variants={fadeInUp}
              maxW="3xl"
              mx="auto"
              textAlign="center"
            >
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.600"
                lineHeight="1.8"
              >
                If you sell something that requires a conversation or
                consultation,{" "}
                <Box as="span" fontWeight="bold" color="gray.900">
                  this will scale you faster than any ads or cold-email system.
                </Box>
              </Text>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* Pricing Section */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg="linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)"
      >
        <Container maxW="7xl" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={16}
          >
            {/* Section header */}
            <MotionBox
              variants={fadeInUp}
              textAlign="center"
              maxW="3xl"
              mx="auto"
            >
              <Badge
                colorScheme="blue"
                px={4}
                py={2}
                rounded="full"
                fontSize="sm"
                fontWeight="semibold"
                mb={6}
              >
                PRICING
              </Badge>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color="gray.900"
                lineHeight="1.2"
              >
                Choose the Plan That Fits Your Growth
              </Heading>
            </MotionBox>

            {/* Pricing cards */}
            <Grid
              templateColumns={{ base: "1fr", lg: "repeat(3, 1fr)" }}
              gap={8}
              w="full"
              alignItems="stretch"
            >
              {/* Growth Plan */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="white"
                  rounded="3xl"
                  p={8}
                  h="full"
                  border="1px solid"
                  borderColor="gray.200"
                  boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                  _hover={{
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)",
                  }}
                  transition="all 0.3s"
                >
                  <VStack align="start" spacing={6}>
                    <Box>
                      <HStack spacing={2} mb={2}>
                        <Text fontSize="2xl">⭐</Text>
                        <Text
                          fontSize="sm"
                          fontWeight="bold"
                          color="gray.500"
                          textTransform="uppercase"
                          letterSpacing="wide"
                        >
                          Growth
                        </Text>
                      </HStack>
                      <HStack align="end" spacing={1}>
                        <Text fontSize="5xl" fontWeight="800" color="gray.900">
                          $1,500
                        </Text>
                        <Text fontSize="lg" color="gray.500" pb={2}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.600" mt={2}>
                        For businesses ready to create consistent inbound
                        conversations
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="gray.100" />

                    <VStack spacing={4} align="start" w="full">
                      {[
                        "2,000 personalized DMs/mo",
                        "3-stage follow-up sequence",
                        "Personalized scripts",
                        "Lead targeting setup",
                        "Weekly reporting",
                        "Dedicated support channel",
                      ].map((feature, index) => (
                        <HStack key={index} spacing={3}>
                          <Icon
                            as={IoCheckmarkCircle}
                            boxSize={5}
                            color="green.500"
                          />
                          <Text color="gray.700">{feature}</Text>
                        </HStack>
                      ))}
                    </VStack>

                    <Button
                      w="full"
                      size="lg"
                      h={14}
                      bg="gray.900"
                      color="white"
                      fontWeight="bold"
                      rounded="xl"
                      _hover={{ bg: "gray.800" }}
                      mt={4}
                    >
                      Get Started
                    </Button>
                  </VStack>
                </Box>
              </MotionBox>

              {/* Scale Plan - Featured */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="linear-gradient(145deg, #1a1a2e 0%, #0f172a 100%)"
                  rounded="3xl"
                  p={8}
                  h="full"
                  position="relative"
                  overflow="hidden"
                  transform={{ lg: "scale(1.05)" }}
                  zIndex={2}
                  boxShadow="0 30px 60px rgba(0,0,0,0.2)"
                >
                  <Box
                    position="absolute"
                    top={-20}
                    right={-20}
                    w="200px"
                    h="200px"
                    bg="radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 60%)"
                  />

                  <Badge
                    position="absolute"
                    top={6}
                    right={6}
                    bg="linear-gradient(90deg, #f59e0b 0%, #f97316 100%)"
                    color="white"
                    px={3}
                    py={1}
                    rounded="full"
                    fontSize="xs"
                    fontWeight="bold"
                  >
                    MOST POPULAR
                  </Badge>

                  <VStack
                    align="start"
                    spacing={6}
                    position="relative"
                    zIndex={1}
                  >
                    <Box>
                      <HStack spacing={2} mb={2}>
                        <Text fontSize="2xl">⭐</Text>
                        <Text
                          fontSize="sm"
                          fontWeight="bold"
                          color="blue.400"
                          textTransform="uppercase"
                          letterSpacing="wide"
                        >
                          Scale
                        </Text>
                      </HStack>
                      <HStack align="end" spacing={1}>
                        <Text fontSize="5xl" fontWeight="800" color="white">
                          $2,500
                        </Text>
                        <Text fontSize="lg" color="gray.400" pb={2}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.400" mt={2}>
                        For founders who want booked calls every single week
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="whiteAlpha.200" />

                    <VStack spacing={4} align="start" w="full">
                      {[
                        "5,000 personalized DMs/mo",
                        "4 follow-ups",
                        "Conversation handling",
                        "Lead pre-qualification",
                        "Weekly campaign optimization",
                        "Split-test messaging",
                        "Lead scoring",
                      ].map((feature, index) => (
                        <HStack key={index} spacing={3}>
                          <Icon
                            as={IoCheckmarkCircle}
                            boxSize={5}
                            color="blue.400"
                          />
                          <Text color="gray.200">{feature}</Text>
                        </HStack>
                      ))}
                    </VStack>

                    <Button
                      w="full"
                      size="lg"
                      h={14}
                      bg="white"
                      color="gray.900"
                      fontWeight="bold"
                      rounded="xl"
                      _hover={{ bg: "gray.100" }}
                      mt={4}
                    >
                      Get Started
                    </Button>
                  </VStack>
                </Box>
              </MotionBox>

              {/* Elite Plan */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="white"
                  rounded="3xl"
                  p={8}
                  h="full"
                  border="1px solid"
                  borderColor="gray.200"
                  boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                  _hover={{
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    transform: "translateY(-4px)",
                  }}
                  transition="all 0.3s"
                >
                  <VStack align="start" spacing={6}>
                    <Box>
                      <HStack spacing={2} mb={2}>
                        <Text fontSize="2xl">⭐</Text>
                        <Text
                          fontSize="sm"
                          fontWeight="bold"
                          color="gray.500"
                          textTransform="uppercase"
                          letterSpacing="wide"
                        >
                          Elite
                        </Text>
                      </HStack>
                      <HStack align="end" spacing={1}>
                        <Text fontSize="5xl" fontWeight="800" color="gray.900">
                          $4,000
                        </Text>
                        <Text fontSize="lg" color="gray.500" pb={2}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.600" mt={2}>
                        For businesses ready for full pipeline domination
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="gray.100" />

                    <VStack spacing={4} align="start" w="full">
                      {[
                        "10,000 personalized DMs/mo",
                        "Unlimited follow-ups",
                        "Full reply management",
                        "Lead qualification + booking",
                        "Advanced audience targeting",
                        "Funnel optimization",
                        "Dedicated growth manager",
                        "Weekly strategy call",
                        "Priority support",
                      ].map((feature, index) => (
                        <HStack key={index} spacing={3}>
                          <Icon
                            as={IoCheckmarkCircle}
                            boxSize={5}
                            color="green.500"
                          />
                          <Text color="gray.700">{feature}</Text>
                        </HStack>
                      ))}
                    </VStack>

                    <Button
                      w="full"
                      size="lg"
                      h={14}
                      bg="gray.900"
                      color="white"
                      fontWeight="bold"
                      rounded="xl"
                      _hover={{ bg: "gray.800" }}
                      mt={4}
                    >
                      Get Started
                    </Button>
                  </VStack>
                </Box>
              </MotionBox>
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* Guarantee Section */}
      <Box py={{ base: 24, lg: 32 }} bg="white">
        <Container maxW="5xl" px={{ base: 6, md: 12 }}>
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Box
              bg="linear-gradient(145deg, #1a1a2e 0%, #0f172a 100%)"
              rounded="3xl"
              p={{ base: 10, md: 16 }}
              textAlign="center"
              position="relative"
              overflow="hidden"
            >
              {/* Gradient orbs */}
              <Box
                position="absolute"
                top="-50%"
                left="-20%"
                w="500px"
                h="500px"
                bg="radial-gradient(circle, rgba(34, 197, 94, 0.15) 0%, transparent 60%)"
              />
              <Box
                position="absolute"
                bottom="-50%"
                right="-20%"
                w="500px"
                h="500px"
                bg="radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 60%)"
              />

              <VStack spacing={8} position="relative" zIndex={1}>
                <Icon as={IoShieldCheckmark} boxSize={16} color="green.400" />
                <Heading
                  as="h2"
                  fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
                  fontWeight="800"
                  color="white"
                  lineHeight="1.3"
                >
                  If You Don&apos;t See Qualified Conversations in 30 Days,
                  <br />
                  <Box as="span" color="green.400">
                    We Work for Free Until You Do.
                  </Box>
                </Heading>
                <VStack spacing={4}>
                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    color="gray.300"
                    maxW="2xl"
                  >
                    This is a performance-driven service. We stand behind it.
                  </Text>
                  <Text fontSize="lg" color="gray.400">
                    No long-term contracts. We earn your business every month.
                  </Text>
                </VStack>
              </VStack>
            </Box>
          </MotionBox>
        </Container>
      </Box>

      {/* Final CTA Section */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg="linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)"
      >
        <Container maxW="4xl" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            spacing={10}
            textAlign="center"
          >
            <MotionBox variants={fadeInUp}>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color="gray.900"
                lineHeight="1.2"
              >
                Ready for Predictable Leads
                <br />
                <Box as="span" color="blue.600">
                  and Booked Calls?
                </Box>
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.600"
                maxW="2xl"
              >
                Let us build your AI-powered outreach machine and fill your
                pipeline — automatically.
              </Text>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Stack
                direction={{ base: "column", sm: "row" }}
                spacing={4}
                justify="center"
              >
                <Button
                  size="lg"
                  h={16}
                  px={12}
                  bg="gray.900"
                  color="white"
                  fontSize="xl"
                  fontWeight="bold"
                  rounded="full"
                  _hover={{
                    bg: "gray.800",
                    transform: "translateY(-4px)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                  }}
                  transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                  boxShadow="0 10px 30px rgba(0,0,0,0.15)"
                  rightIcon={<BsArrowRight />}
                >
                  Book a Strategy Call
                </Button>
                <Button
                  size="lg"
                  h={16}
                  px={10}
                  variant="outline"
                  borderWidth={2}
                  borderColor="gray.300"
                  color="gray.700"
                  fontSize="lg"
                  fontWeight="semibold"
                  rounded="full"
                  _hover={{
                    bg: "gray.50",
                    borderColor: "gray.400",
                  }}
                  transition="all 0.3s"
                >
                  Watch Demo
                </Button>
              </Stack>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* Footer */}
      <Box py={12} bg="white" borderTop="1px solid" borderColor="gray.100">
        <Container maxW="7xl" px={{ base: 6, md: 12 }}>
          <Text textAlign="center" color="gray.500" fontSize="sm">
            © 2025 AI Outreach Agency. All rights reserved.
          </Text>
        </Container>
      </Box>
    </Box>
  );
}

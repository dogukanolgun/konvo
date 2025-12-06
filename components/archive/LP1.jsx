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
  Flex,
  Icon,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  IoCheckmarkCircle,
  IoSparkles,
  IoRocketSharp,
  IoShieldCheckmark,
} from "react-icons/io5";
import { HiOutlineSparkles, HiLightningBolt } from "react-icons/hi";
import { BsStars, BsArrowRight } from "react-icons/bs";
import {
  FiTarget,
  FiUsers,
  FiMessageCircle,
  FiZap,
  FiAward,
  FiTrendingUp,
} from "react-icons/fi";

const MotionBox = motion.create(Box);
const MotionVStack = motion.create(VStack);
const MotionFlex = motion.create(Flex);

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 },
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

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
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

        {/* Subtle grid pattern overlay */}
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
          maxW="7xl"
          px={{ base: 6, md: 12, lg: 16 }}
          position="relative"
          zIndex={1}
        >
          <Grid
            templateColumns={{ base: "1fr", lg: "1.1fr 0.9fr" }}
            gap={{ base: 12, lg: 20 }}
            alignItems="center"
          >
            {/* Left Column */}
            <MotionVStack
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              spacing={8}
              align="start"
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
                  <Text>AI-Powered Outreach for Skool Creators</Text>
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
                  Done-For-You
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
                    Skool Member
                  </Box>
                  <br />
                  Acquisition
                </Heading>
              </MotionBox>

              {/* Subheadline */}
              <MotionBox variants={fadeInUp}>
                <Text
                  fontSize={{ base: "lg", md: "xl", lg: "2xl" }}
                  color="gray.600"
                  lineHeight="1.7"
                  maxW="xl"
                  fontWeight="400"
                >
                  AI-personalized outreach that fills your Skool with qualified
                  members —
                  <Box as="span" color="gray.900" fontWeight="600">
                    {" "}
                    without you sending a single message.
                  </Box>
                </Text>
              </MotionBox>

              {/* CTAs */}
              <MotionBox variants={fadeInUp} pt={4}>
                <Stack direction={{ base: "column", sm: "row" }} spacing={4}>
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
                <Text fontSize="sm" color="gray.500" mt={4} fontStyle="italic">
                  See if you qualify →
                </Text>
              </MotionBox>
            </MotionVStack>

            {/* Right Column - Dashboard Mockup */}
            <MotionBox
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              display={{ base: "none", lg: "block" }}
            >
              <Box
                position="relative"
                bg="linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f172a 100%)"
                rounded="3xl"
                p={8}
                boxShadow="0 50px 100px -20px rgba(0, 0, 0, 0.25), 0 30px 60px -30px rgba(0, 0, 0, 0.3)"
                border="1px solid"
                borderColor="whiteAlpha.100"
              >
                {/* Mock dashboard header */}
                <HStack justify="space-between" mb={6}>
                  <HStack spacing={2}>
                    <Box w={3} h={3} rounded="full" bg="red.400" />
                    <Box w={3} h={3} rounded="full" bg="yellow.400" />
                    <Box w={3} h={3} rounded="full" bg="green.400" />
                  </HStack>
                  <HStack
                    spacing={2}
                    px={3}
                    py={1}
                    bg="whiteAlpha.100"
                    rounded="full"
                  >
                    <Box w={2} h={2} rounded="full" bg="green.400" />
                    <Text fontSize="xs" color="green.400">
                      Live
                    </Text>
                  </HStack>
                </HStack>

                {/* Stats row */}
                <Grid templateColumns="repeat(3, 1fr)" gap={4} mb={6}>
                  {[
                    { label: "Messages Sent", value: "12,847", change: "+24%" },
                    { label: "Response Rate", value: "34.2%", change: "+8%" },
                    { label: "Calls Booked", value: "127", change: "+31%" },
                  ].map((stat, i) => (
                    <Box key={i} bg="whiteAlpha.50" rounded="xl" p={4}>
                      <Text fontSize="xs" color="gray.400" mb={1}>
                        {stat.label}
                      </Text>
                      <HStack justify="space-between" align="end">
                        <Text fontSize="xl" fontWeight="bold" color="white">
                          {stat.value}
                        </Text>
                        <Text fontSize="xs" color="green.400">
                          {stat.change}
                        </Text>
                      </HStack>
                    </Box>
                  ))}
                </Grid>

                {/* Activity feed */}
                <VStack spacing={3} align="stretch">
                  {[
                    {
                      name: "Sarah M.",
                      action: "replied to your DM",
                      time: "2m ago",
                    },
                    {
                      name: "Mike D.",
                      action: "booked a call",
                      time: "5m ago",
                    },
                    {
                      name: "Alex K.",
                      action: "joined your Skool",
                      time: "12m ago",
                    },
                  ].map((activity, i) => (
                    <HStack
                      key={i}
                      bg="whiteAlpha.50"
                      rounded="lg"
                      p={3}
                      spacing={3}
                    >
                      <Box
                        w={8}
                        h={8}
                        rounded="full"
                        bg="blue.500"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Text fontSize="xs" fontWeight="bold" color="white">
                          {activity.name[0]}
                        </Text>
                      </Box>
                      <Box flex={1}>
                        <Text fontSize="sm" color="white">
                          <Box as="span" fontWeight="semibold">
                            {activity.name}
                          </Box>{" "}
                          {activity.action}
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                          {activity.time}
                        </Text>
                      </Box>
                    </HStack>
                  ))}
                </VStack>

                {/* Glow effect */}
                <Box
                  position="absolute"
                  top="-50%"
                  right="-30%"
                  w="400px"
                  h="400px"
                  bg="radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 60%)"
                  pointerEvents="none"
                />
              </Box>
            </MotionBox>
          </Grid>
        </Container>
      </Box>

      {/* Problem Section */}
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
                Creators shouldn&apos;t be
                <br />
                <Box as="span" color="red.400">
                  manually sending DMs.
                </Box>
              </Heading>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.400"
                maxW="2xl"
                mx="auto"
              >
                But most outreach services fail you in one of these ways:
              </Text>
            </MotionBox>

            {/* Problem cards */}
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
              gap={5}
              w="full"
              maxW="4xl"
              mx="auto"
            >
              {[
                {
                  icon: "😤",
                  title: "Send generic spam",
                  desc: "Copy-paste templates that get you blocked",
                },
                {
                  icon: "🎯",
                  title: "Hit the wrong audience",
                  desc: "Wasting time on unqualified leads",
                },
                {
                  icon: "💔",
                  title: "Ruin your brand",
                  desc: "Aggressive tactics that damage reputation",
                },
                {
                  icon: "👻",
                  title: "Get zero replies",
                  desc: "Messages that disappear into the void",
                },
              ].map((problem, index) => (
                <MotionBox
                  key={index}
                  variants={fadeInUp}
                  bg="whiteAlpha.50"
                  backdropFilter="blur(20px)"
                  border="1px solid"
                  borderColor="whiteAlpha.100"
                  rounded="2xl"
                  p={6}
                  _hover={{
                    bg: "whiteAlpha.100",
                    borderColor: "red.500",
                    transform: "translateY(-4px)",
                  }}
                  transition="all 0.3s"
                  cursor="default"
                >
                  <HStack spacing={4} align="start">
                    <Text fontSize="3xl">{problem.icon}</Text>
                    <Box>
                      <Text
                        fontSize="lg"
                        fontWeight="bold"
                        color="white"
                        mb={1}
                      >
                        {problem.title}
                      </Text>
                      <Text fontSize="sm" color="gray.400">
                        {problem.desc}
                      </Text>
                    </Box>
                  </HStack>
                </MotionBox>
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
              position="relative"
              overflow="hidden"
            >
              <Box
                position="absolute"
                inset={0}
                bg="linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.05) 50%, transparent 100%)"
              />
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color="white"
                lineHeight="1.6"
                position="relative"
                zIndex={1}
              >
                Meanwhile, your Skool sits under-subscribed with members who
                would gladly pay…{" "}
                <Box as="span" fontWeight="bold" color="blue.400">
                  if they ever heard from you.
                </Box>
              </Text>
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* Solution Section */}
      <Box py={{ base: 24, lg: 32 }} bg="white" position="relative">
        <Container maxW="7xl" px={{ base: 6, md: 12 }}>
          <MotionVStack
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            spacing={20}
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
              >
                We Build a Predictable DM Pipeline
                <br />
                <Box as="span" color="blue.600">
                  That Brings In New Members Every Week
                </Box>
              </Heading>
            </MotionBox>

            {/* Two column layout */}
            <Grid
              templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }}
              gap={{ base: 12, lg: 20 }}
              w="full"
            >
              {/* Your prospects get */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="gray.50"
                  rounded="3xl"
                  p={{ base: 8, md: 10 }}
                  h="full"
                  border="1px solid"
                  borderColor="gray.100"
                >
                  <HStack spacing={3} mb={8}>
                    <Icon as={FiMessageCircle} boxSize={6} color="blue.600" />
                    <Heading
                      as="h3"
                      fontSize="2xl"
                      fontWeight="bold"
                      color="gray.900"
                    >
                      Your prospects get:
                    </Heading>
                  </HStack>
                  <VStack spacing={5} align="start">
                    {[
                      "A personalized message",
                      "That references their content",
                      "That feels genuinely human",
                      "That sparks real conversations",
                      "With automated follow-ups",
                      "And smart response handling",
                    ].map((item, index) => (
                      <HStack key={index} spacing={4} align="start">
                        <Icon
                          as={IoCheckmarkCircle}
                          boxSize={6}
                          color="green.500"
                          mt={0.5}
                        />
                        <Text
                          fontSize="lg"
                          color="gray.700"
                          fontWeight="medium"
                        >
                          {item}
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </MotionBox>

              {/* You get */}
              <MotionBox variants={fadeInUp}>
                <Box
                  bg="linear-gradient(145deg, #1a1a2e 0%, #0f172a 100%)"
                  rounded="3xl"
                  p={{ base: 8, md: 10 }}
                  h="full"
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
                  <HStack spacing={3} mb={8} position="relative" zIndex={1}>
                    <Icon as={FiTrendingUp} boxSize={6} color="blue.400" />
                    <Heading
                      as="h3"
                      fontSize="2xl"
                      fontWeight="bold"
                      color="white"
                    >
                      You get:
                    </Heading>
                  </HStack>
                  <VStack
                    spacing={6}
                    align="start"
                    position="relative"
                    zIndex={1}
                  >
                    {[
                      { text: "More conversations", icon: FiMessageCircle },
                      { text: "More booked calls", icon: FiUsers },
                      { text: "More paying members", icon: FiAward },
                    ].map((item, index) => (
                      <HStack key={index} spacing={4}>
                        <Box
                          w={12}
                          h={12}
                          rounded="xl"
                          bg="blue.500"
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                        >
                          <Icon as={item.icon} boxSize={5} color="white" />
                        </Box>
                        <Text fontSize="2xl" fontWeight="bold" color="white">
                          {item.text}
                        </Text>
                        {index < 2 && (
                          <Icon
                            as={BsArrowRight}
                            boxSize={5}
                            color="blue.400"
                            ml={2}
                          />
                        )}
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              </MotionBox>
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* Differentiators Section */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg="linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)"
        position="relative"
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
                bg="gray.900"
                color="white"
                px={4}
                py={2}
                rounded="full"
                fontSize="sm"
                fontWeight="semibold"
                mb={6}
              >
                WHY US
              </Badge>
              <Heading
                as="h2"
                fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                fontWeight="800"
                color="gray.900"
                lineHeight="1.2"
              >
                What Makes This Different
              </Heading>
              <Text fontSize="xl" color="gray.600" mt={6}>
                Not just another outreach tool. A complete growth system.
              </Text>
            </MotionBox>

            {/* Feature cards */}
            <Grid
              templateColumns={{
                base: "1fr",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              }}
              gap={6}
              w="full"
            >
              {[
                {
                  icon: HiOutlineSparkles,
                  title: "AI-Personalized at Scale",
                  description:
                    "Every message is unique to the prospect, not a template blast. Our AI references their content, achievements, and interests.",
                  color: "purple",
                },
                {
                  icon: FiZap,
                  title: "Zero Work for You",
                  description:
                    "We write the scripts, build the audiences, run the DMs, handle replies, and book conversations. You just show up.",
                  color: "blue",
                },
                {
                  icon: FiTarget,
                  title: "Hyper-Relevant Targeting",
                  description:
                    "We pull from your ideal creator audiences — Skool communities, IG followers, Twitter lists, creators in your niche.",
                  color: "green",
                },
                {
                  icon: FiTrendingUp,
                  title: "Conversion-Optimized",
                  description:
                    "Follow-ups are proven to convert cold contacts into buyers. We've tested thousands of messages to find what works.",
                  color: "orange",
                },
                {
                  icon: FiAward,
                  title: "Proven in Skool",
                  description:
                    "Optimized specifically for creators selling community, cohorts, coaching, masterminds, or info products.",
                  color: "pink",
                },
                {
                  icon: IoShieldCheckmark,
                  title: "Brand-Safe Approach",
                  description:
                    "No spam tactics. Every message protects your reputation while building genuine relationships.",
                  color: "teal",
                },
              ].map((feature, index) => (
                <MotionBox
                  key={index}
                  variants={fadeInUp}
                  bg="white"
                  rounded="2xl"
                  p={8}
                  border="1px solid"
                  borderColor="gray.200"
                  boxShadow="0 4px 20px rgba(0,0,0,0.04)"
                  _hover={{
                    borderColor: `${feature.color}.300`,
                    boxShadow: `0 20px 40px rgba(0,0,0,0.08)`,
                    transform: "translateY(-8px)",
                  }}
                  transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
                >
                  <Box
                    w={14}
                    h={14}
                    rounded="2xl"
                    bg={`${feature.color}.50`}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mb={6}
                  >
                    <Icon
                      as={feature.icon}
                      boxSize={7}
                      color={`${feature.color}.500`}
                    />
                  </Box>
                  <Heading
                    as="h3"
                    fontSize="xl"
                    fontWeight="bold"
                    color="gray.900"
                    mb={3}
                  >
                    {feature.title}
                  </Heading>
                  <Text color="gray.600" lineHeight="1.7">
                    {feature.description}
                  </Text>
                </MotionBox>
              ))}
            </Grid>
          </MotionVStack>
        </Container>
      </Box>

      {/* Social Proof Section */}
      <Box py={{ base: 20, lg: 28 }} bg="white">
        <Container maxW="4xl" px={{ base: 6, md: 12 }}>
          <MotionBox
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Box
              bg="gray.50"
              rounded="3xl"
              p={{ base: 10, md: 16 }}
              textAlign="center"
              position="relative"
              border="1px solid"
              borderColor="gray.100"
            >
              <Text fontSize="5xl" mb={6}>
                &ldquo;
              </Text>
              <Text
                fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
                color="gray.900"
                fontWeight="500"
                lineHeight="1.5"
                mb={8}
              >
                Within 14 days I brought in 27 paying Skool members.
                <Box as="span" color="blue.600" fontWeight="bold">
                  {" "}
                  Easiest money I&apos;ve spent this year.
                </Box>
              </Text>
              <VStack spacing={1}>
                <Text fontWeight="bold" color="gray.900">
                  Creator
                </Text>
                <Text color="gray.500">30k YouTube Subscribers</Text>
              </VStack>
            </Box>
          </MotionBox>
        </Container>
      </Box>

      {/* Pricing Section */}
      <Box
        py={{ base: 24, lg: 32 }}
        bg="linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)"
        position="relative"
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
                Plans Designed to Scale Your Skool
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
                      <Text
                        fontSize="sm"
                        fontWeight="bold"
                        color="gray.500"
                        textTransform="uppercase"
                        letterSpacing="wide"
                      >
                        Growth
                      </Text>
                      <HStack align="end" spacing={1} mt={2}>
                        <Text fontSize="5xl" fontWeight="800" color="gray.900">
                          $1,500
                        </Text>
                        <Text fontSize="lg" color="gray.500" pb={2}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.600" mt={2}>
                        Ideal for creators under 200 members
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="gray.100" />

                    <VStack spacing={4} align="start" w="full">
                      {[
                        "2,000 personalized DMs/mo",
                        "3 automated follow-ups",
                        "Lead targeting",
                        "Basic reporting",
                        "Script optimization",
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
                  {/* Glow */}
                  <Box
                    position="absolute"
                    top={-20}
                    right={-20}
                    w="200px"
                    h="200px"
                    bg="radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 60%)"
                  />

                  {/* Popular badge */}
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
                      <Text
                        fontSize="sm"
                        fontWeight="bold"
                        color="blue.400"
                        textTransform="uppercase"
                        letterSpacing="wide"
                      >
                        Scale
                      </Text>
                      <HStack align="end" spacing={1} mt={2}>
                        <Text fontSize="5xl" fontWeight="800" color="white">
                          $2,500
                        </Text>
                        <Text fontSize="lg" color="gray.400" pb={2}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.400" mt={2}>
                        For creators 200–500 members
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="whiteAlpha.200" />

                    <VStack spacing={4} align="start" w="full">
                      {[
                        "5,000 personalized DMs/mo",
                        "4 follow-ups",
                        "Response handling",
                        "Weekly data reports",
                        "Active campaign optimization",
                        "A/B message testing",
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
                      <Text
                        fontSize="sm"
                        fontWeight="bold"
                        color="gray.500"
                        textTransform="uppercase"
                        letterSpacing="wide"
                      >
                        Elite
                      </Text>
                      <HStack align="end" spacing={1} mt={2}>
                        <Text fontSize="5xl" fontWeight="800" color="gray.900">
                          $4,000
                        </Text>
                        <Text fontSize="lg" color="gray.500" pb={2}>
                          /mo
                        </Text>
                      </HStack>
                      <Text color="gray.600" mt={2}>
                        For creators ready to dominate
                      </Text>
                    </Box>

                    <Box w="full" h="1px" bg="gray.100" />

                    <VStack spacing={4} align="start" w="full">
                      {[
                        "10,000 personalized DMs/mo",
                        "Unlimited follow-ups",
                        "Full response handling",
                        "Lead qualification",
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
                  fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
                  fontWeight="800"
                  color="white"
                  lineHeight="1.2"
                >
                  Your Pipeline Will Fill —
                  <br />
                  <Box as="span" color="green.400">
                    Or We Work For Free
                  </Box>
                </Heading>
                <Text
                  fontSize={{ base: "lg", md: "xl" }}
                  color="gray.300"
                  maxW="2xl"
                  lineHeight="1.8"
                >
                  If you don&apos;t see engagement and qualified conversations
                  in the first 30 days, we&apos;ll keep running your campaigns
                  at no cost until you do.
                </Text>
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
                Want predictable new members
                <br />
                <Box as="span" color="blue.600">
                  every week?
                </Box>
              </Heading>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color="gray.600"
                maxW="2xl"
              >
                Let&apos;s build your outreach system so you never worry about
                your Skool growth again.
              </Text>
            </MotionBox>

            <MotionBox variants={fadeInUp}>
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
            </MotionBox>
          </MotionVStack>
        </Container>
      </Box>

      {/* Footer */}
      <Box py={12} bg="white" borderTop="1px solid" borderColor="gray.100">
        <Container maxW="7xl" px={{ base: 6, md: 12 }}>
          <Text textAlign="center" color="gray.500" fontSize="sm">
            © 2025 DFY Outreach Agency. All rights reserved.
          </Text>
        </Container>
      </Box>
    </Box>
  );
}

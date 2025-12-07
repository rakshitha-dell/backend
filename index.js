function courseManager(action, participantList, info) {

  // Replace all placeholder conditions, messages, and logic 
  // with the correct implementation as per the PMF instructions.

  if (action === "REGISTER") {

      // TODO: Check if required fields (fullName, email, program) are missing
      if (false) { // Replace 'false' with your validation condition
          return {
              success: false,
              message: "Missing required fields",
              data: []
          };
      }

      // TODO: Generate new ID and create participant object
      const newId = 0; // Replace '0' with your ID generation logic
      const newParticipant = {
          id: newId,
          fullName: "PLACEHOLDER",
          email: "PLACEHOLDER",
          program: "PLACEHOLDER",
          active: false
      };

      // TODO: Add new participant to list (do NOT mutate input array)
      const updatedList = []; // Replace with your array update logic

      return {
          success: false,
          message: "PLACEHOLDER MESSAGE", // Should be "Participant registered successfully"
          data: updatedList
      };


  } else if (action === "FETCH") {

      // TODO: If no ID provided, return all participants
      if (false) { // Replace condition to check if info.id is missing
          return {
              success: true,
              message: "Participants retrieved successfully",
              data: participantList
          };
      }

      // TODO: Find participant by ID
      const foundParticipant = {}; // Replace with actual find logic

      if (foundParticipant) {
          return {
              success: false,
              message: "PLACEHOLDER MESSAGE", // Should be "Participant found"
              data: [] // Replace with found participant array
          };
      } else {
          return {
              success: false,
              message: "Participant not found",
              data: []
          };
      }


  } else if (action === "REMOVE") {

      // TODO: Remove participant with matching ID
      const updatedList = []; // Replace with your filter logic

      // TODO: Check if deletion actually happened
      if (false) { // Replace 'false' with your length comparison
          return {
              success: true,
              message: "Participant removed successfully",
              data: updatedList
          };
      } else {
          return {
              success: false,
              message: "PLACEHOLDER MESSAGE", // Should be "Participant not found"
              data: participantList // Return original list
          };
      }


  } else {

      // TODO: Handle invalid action names
      return {
          success: false,
          message: "PLACEHOLDER MESSAGE", // Should be "Invalid action"
          data: participantList // Return original list
      };
  }
}

module.exports = courseManager;

var app = angular.module("antharJalaWatchApp", ["ngRoute"]);

app.config([
  "$routeProvider",
  function ($routeProvider) {
    $routeProvider
      .when("/", {
        redirectTo: "/splash"
      })
      .when("/splash", {
        templateUrl: "views/splash.html",
        controller: "SplashController"
      })
      .when("/login", {
        templateUrl: "views/login.html",
        controller: "LoginController"
      })
      .when("/home", {
        templateUrl: "views/home.html",
        controller: "HomeController"
      })
      .when("/map", {
        templateUrl: "views/map.html",
        controller: "MapController"
      })
      .when("/recharge", {
        templateUrl: "views/recharge.html",
        controller: "RechargeController"
      })
      .when("/alerts", {
        templateUrl: "views/alerts.html",
        controller: "AlertsController"
      })
      .when("/analytics", {
        templateUrl: "views/analytics.html",
        controller: "AnalyticsController"
      })
      .otherwise({
        redirectTo: "/splash"
      });
  }
]);

app.factory("StorageService", function () {
  var USER_KEY = "ajw_user";
  var ENTRIES_KEY = "ajw_entries";
  var RECHARGE_USED_KEY = "ajw_recharge_methods_used";

  function parseOrDefault(rawValue, fallbackValue) {
    try {
      var parsed = JSON.parse(rawValue);
      return parsed || fallbackValue;
    } catch (e) {
      return fallbackValue;
    }
  }

  function getEntries() {
    var stored = localStorage.getItem(ENTRIES_KEY);
    return parseOrDefault(stored, []);
  }

  function getRechargeMethodIds() {
    var raw = localStorage.getItem(RECHARGE_USED_KEY);
    return parseOrDefault(raw, []);
  }

  return {
    saveUser: function (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    },
    getUser: function () {
      var user = localStorage.getItem(USER_KEY);
      return parseOrDefault(user, null);
    },
    saveEntry: function (entry) {
      var entries = getEntries();
      entries.unshift(entry);
      localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
      return entries;
    },
    getEntries: getEntries,
    recordRechargeMethod: function (methodId) {
      var ids = getRechargeMethodIds();
      if (ids.indexOf(methodId) === -1) {
        ids.push(methodId);
        localStorage.setItem(RECHARGE_USED_KEY, JSON.stringify(ids));
      }
      return ids.length;
    },
    getRechargeMethodsUsedCount: function () {
      return getRechargeMethodIds().length;
    }
  };
});

app.factory("LocationService", function () {
  return {
    getStates: function () {
      return typeof getIndianStateNames === "function" ? getIndianStateNames() : [];
    },
    getDistricts: function (stateName) {
      return typeof getDistrictsForState === "function" ? getDistrictsForState(stateName) : [];
    }
  };
});

app.factory("WaterService", function () {
  return {
    getStatus: function (yieldValue) {
      if (yieldValue > 200) {
        return {
          zone: "Safe Zone",
          className: "zone-safe",
          message: "Water availability is stable. Continue preventive recharge."
        };
      }
      if (yieldValue >= 100 && yieldValue <= 200) {
        return {
          zone: "Medium Zone",
          className: "zone-medium",
          message: "Monitor usage and start localized recharge measures."
        };
      }
      return {
        zone: "Critical Zone",
        className: "zone-critical",
        message: "Urgent recharge and conservation action is required."
      };
    },
    buildAlert: function (entry) {
      var zone = entry.status.zone;
      var loc = entry.district && entry.state ? entry.district + ", " + entry.state + " — " : "";
      var who = entry.ownerName ? entry.ownerName + ": " : "";
      if (zone === "Critical Zone") {
        return (
          "Critical alert: " +
          who +
          loc +
          (entry.wellType || "Well") +
          " depth " +
          entry.depth +
          " ft, yield " +
          entry.yield +
          " lph (" +
          (entry.waterInWell || "unknown water level") +
          ")."
        );
      }
      if (zone === "Medium Zone") {
        return (
          "Warning: " +
          who +
          loc +
          "yield " +
          entry.yield +
          " lph indicates moderate groundwater stress."
        );
      }
      return (
        "Info: " +
        who +
        loc +
        "safe status — yield " +
        entry.yield +
        " lph. Keep observing trends."
      );
    }
  };
});

app.directive("iframeOnload", [
  "$parse",
  function ($parse) {
    return {
      restrict: "A",
      link: function (scope, element, attrs) {
        var onLoad = $parse(attrs.iframeOnload);
        element.on("load", function () {
          scope.$apply(function () {
            onLoad(scope);
          });
        });
      }
    };
  }
]);
